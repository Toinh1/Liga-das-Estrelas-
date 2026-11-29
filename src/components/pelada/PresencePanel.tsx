import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUp, Check, ChevronDown, ClipboardCopy, ClipboardPaste, Repeat, UserPlus, X } from 'lucide-react';
import { useBaba } from '../../context/BabaContext';
import { babaService } from '../../services/babaService';
import { pickLineIds, suggestTeamCount, teamSplitLabel, type Pelada, type Player, type PresenceStatus } from '../../types/domain';
import { resolveRoster, type RosterChoices } from '../../utils/rosterParser';
import { RosterLinesEditor } from '../RosterLinesEditor';
import { formatShortDateBR } from '../../utils/statsEngine';
import { GkTag, Modal, PlayerAvatar, inputClass, playerLabel, primaryBtn } from '../ui';

export function getPresenceGroups(pelada: Pelada, players: Player[]) {
  const byId = new Map(players.map((p) => [p.id, p]));
  const confirmedSet = new Set(pelada.confirmedPlayerIds);
  const declinedSet = new Set(pelada.declinedPlayerIds);
  const reserveSet = new Set((pelada.reservePlayerIds ?? []).filter((id) => !confirmedSet.has(id)));
  const pick = (ids: string[]) =>
    ids.map((id) => byId.get(id)).filter((p): p is Player => Boolean(p));
  return {
    confirmed: pick(pelada.confirmedPlayerIds),
    declined: pick(pelada.declinedPlayerIds.filter((id) => !confirmedSet.has(id) && !reserveSet.has(id))),
    reserves: pick(Array.from(reserveSet)),
    pending: players.filter((p) => p.active && !confirmedSet.has(p.id) && !declinedSet.has(p.id) && !reserveSet.has(p.id)),
  };
}

export const PresencePanel: React.FC<{ pelada: Pelada; onGoToTeams?: () => void }> = ({ pelada, onGoToTeams }) => {
  const { snapshot, user, isAdmin, runAction, busyAction, pushToast } = useBaba();
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importChoices, setImportChoices] = useState<RosterChoices>({});
  const [addOpen, setAddOpen] = useState(false);
  /** Confirmado que vai sair: pergunta qual suplente entra no lugar */
  const [leaving, setLeaving] = useState<Player | null>(null);

  const groups = useMemo(
    () => (snapshot ? getPresenceGroups(pelada, snapshot.players) : null),
    [pelada, snapshot]
  );
  if (!snapshot || !user || !groups) return null;

  const isFinished = pelada.status === 'finished';
  const resolved = importText ? resolveRoster(importText, snapshot.players, importChoices) : null;
  const parsed = resolved?.items ?? [];
  const parsedMain = parsed.filter((p) => !p.reserve);
  const parsedReserves = parsed.filter((p) => p.reserve);
  const unanswered = resolved ? resolved.rows.filter((r) => r.ambiguous).length : 0;

  const setFor = (playerId: string, status: PresenceStatus) =>
    runAction(() => babaService.setPlayerPresence(pelada.id, playerId, status));

  const handleImport = async () => {
    if (parsed.length === 0) return;
    const toInput = (it: (typeof parsed)[number]) => ({
      name: it.name,
      position: it.position,
      matchedPlayerId: it.matchedPlayerId,
      skillLevel: it.skillLevel,
      forceNew: it.forceNew,
    });
    const res = await runAction(async () => {
      const ids = parsedMain.length ? await babaService.ensurePlayersFromRoster(parsedMain.map(toInput)) : [];
      const reserveIds = parsedReserves.length ? await babaService.ensurePlayersFromRoster(parsedReserves.map(toInput)) : [];
      const total = new Set([...pelada.confirmedPlayerIds, ...ids]).size;
      await babaService.setConfirmedList(pelada.id, [...pelada.confirmedPlayerIds, ...ids]);
      if (reserveIds.length) {
        const confirmedNow = new Set([...pelada.confirmedPlayerIds, ...ids]);
        await babaService.setReserves(
          pelada.id,
          [...(pelada.reservePlayerIds ?? []), ...reserveIds].filter((id) => !confirmedNow.has(id))
        );
      }
      // 18 jogadores = 3 times, 24 = 4 times (só antes de ter times/jogos)
      const want = suggestTeamCount(total);
      const noTeamsYet =
        Object.values(pelada.lineRosters).flat().length === 0 && !snapshot.matches.some((m) => m.peladaId === pelada.id);
      if (noTeamsYet && want !== pelada.participatingLineIds.length) {
        const next = pickLineIds(pelada.participatingLineIds, snapshot.lines.map((l) => l.id), want);
        if (next) {
          await babaService.setParticipatingLines(pelada.id, next);
          pushToast(`Lista com ${total}: ${want} times nesta pelada`);
        }
      }
      return ids.length;
    }, 'Lista importada!');
    if (res) {
      setImportText('');
      setImportChoices({});
      setImportOpen(false);
    }
  };

  const copyList = () => {
    const text = [
      `⚽ *${pelada.title} — ${formatShortDateBR(pelada.date)}${pelada.time ? ` às ${pelada.time}` : ''}*`,
      pelada.location ? `📍 ${pelada.location}` : '',
      '',
      `✅ *Confirmados (${groups.confirmed.length})*`,
      ...groups.confirmed.map((p, i) => `${i + 1}. ${playerLabel(p)}${p.position === 'Goleiro' ? ' (GK)' : ''}`),
      groups.reserves.length ? `\n🔁 *Suplentes (${groups.reserves.length})*` : '',
      ...groups.reserves.map((p, i) => `${i + 1}. ${playerLabel(p)}`),
      groups.declined.length ? `\n❌ *Não vão:* ${groups.declined.map(playerLabel).join(', ')}` : '',
    ]
      .filter((l) => l !== '')
      .join('\n');
    navigator.clipboard
      .writeText(text)
      .then(() => pushToast('Lista copiada!'))
      .catch(() => pushToast('Não foi possível copiar', undefined, 'error'));
  };

  const canEdit = isAdmin && !isFinished;
  const others = [
    ...groups.pending.map((p) => ({ p, st: 'pending' as const })),
    ...groups.declined.map((p) => ({ p, st: 'declined' as const })),
  ];

  /** Linha de jogador (chamada como função para não remontar a lista a cada toque). */
  const PlayerRow = ({ p, status }: { p: Player; status: PresenceStatus }) => (
    <li key={p.id} className="flex items-center justify-between gap-2 px-3.5 py-2">
      <div className="flex items-center gap-2.5 min-w-0">
        <PlayerAvatar player={p} size={26} />
        <span className="text-sm text-white truncate">{playerLabel(p)}</span>
        {p.position === 'Goleiro' && <GkTag />}
        {p.id === user.playerId && <span className="text-[11px] text-lime-400 font-semibold">você</span>}
        {status === 'declined' && <span className="text-[11px] text-rose-300">não vai</span>}
      </div>
      {canEdit &&
        (status === 'confirmed' ? (
          <button
            disabled={busyAction}
            onClick={() => (groups.reserves.length ? setLeaving(p) : setFor(p.id, 'declined'))}
            className="p-2 -mr-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-white/[0.06] transition cursor-pointer disabled:opacity-40"
            title="Tirar da lista"
            aria-label={`Tirar ${playerLabel(p)} da lista`}
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex items-center gap-1.5 -mr-1 shrink-0">
          <button
            disabled={busyAction}
            onClick={() => runAction(() => babaService.setReserves(pelada.id, [...(pelada.reservePlayerIds ?? []), p.id]), `${playerLabel(p)} na suplência`)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-400/40 text-sky-200 hover:bg-sky-400/10 text-xs font-semibold transition cursor-pointer disabled:opacity-40"
            aria-label={`Colocar ${playerLabel(p)} como suplente`}
          >
            <Repeat className="w-3.5 h-3.5" /> Suplente
          </button>
          <button
            disabled={busyAction}
            onClick={() => setFor(p.id, 'confirmed')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 -mr-1 rounded-lg border border-lime-400/40 text-lime-300 hover:bg-lime-400/10 text-xs font-semibold transition cursor-pointer disabled:opacity-40"
            aria-label={`Colocar ${playerLabel(p)} na lista`}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={3} /> Confirmar
          </button>
          </div>
        ))}
    </li>
  );

  return (
    <div className="space-y-5">
      {/* RESUMO EM UMA LINHA */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-300">
          <strong className="text-lime-400">{groups.confirmed.length} confirmados</strong>
          <span className="text-slate-500"> · {groups.pending.length} sem resposta · {groups.declined.length} não vão</span>
        </p>
        <button
          onClick={copyList}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/25 transition cursor-pointer"
          title="Copiar lista para o WhatsApp"
        >
          <ClipboardCopy className="w-3.5 h-3.5" /> Copiar
        </button>
      </div>

      {/* IMPORTAR DO WHATSAPP (aberto pelo rodapé) */}
      {importOpen && canEdit && (
        <section className="rounded-xl bg-[#131613] border border-lime-400/30 p-3.5 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">Importar lista do WhatsApp</h3>
            <button
              onClick={() => setImportOpen(false)}
              className="p-1.5 -mr-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] cursor-pointer"
              aria-label="Fechar importação"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <textarea
            rows={7}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder={'Cole a lista com o nível na frente (1 = melhor, 6 = mais fraco):\nSaladinha 1\nPepeu 2\nPedro (GK) 3\n\nSuplentes:\nJoão 4'}
            className={`${inputClass} leading-relaxed`}
          />
          <RosterLinesEditor
            text={importText}
            onChange={setImportText}
            players={snapshot.players}
            choices={importChoices}
            onChoicesChange={setImportChoices}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-400">
              {parsed.length} nome(s) · {parsed.filter((p) => p.skillLevel !== undefined).length} com nível ·{' '}
              {parsed.filter((p) => p.isNew).length} novo(s) cadastro(s)
            </span>
            {parsed.length > 0 && (
              <span className="w-full text-sm font-bold text-lime-300">
                {teamSplitLabel(new Set([...pelada.confirmedPlayerIds, ...parsedMain.map((p) => p.matchedPlayerId ?? p.key)]).size)}
                {parsedReserves.length > 0 && ` · ${parsedReserves.length} suplente(s)`}
              </span>
            )}
            {unanswered > 0 && (
              <span className="w-full text-xs font-semibold text-amber-300">
                Responda "Quem é?" em {unanswered} {unanswered === 1 ? 'linha' : 'linhas'} antes de confirmar.
              </span>
            )}
            <button disabled={busyAction || parsed.length === 0 || unanswered > 0} onClick={handleImport} className={primaryBtn}>
              Marcar como confirmados
            </button>
          </div>
        </section>
      )}

      {/* LISTA DOS CONFIRMADOS */}
      <section className="space-y-2.5">
        <h2 className="font-display font-bold uppercase text-lg text-white leading-none">
          Confirmados <span className="text-slate-500">({groups.confirmed.length})</span>
        </h2>
        {groups.confirmed.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-slate-400">
            Ninguém na lista ainda.
            {canEdit && ' Use "Importar lista" no rodapé ou confirme os jogadores abaixo.'}
          </div>
        ) : (
          <ul className="rounded-xl bg-[#131613] border border-white/[0.08] divide-y divide-white/[0.06] md:grid md:grid-cols-2 md:divide-y-0">
            {groups.confirmed.map((p) => (
              PlayerRow({ p, status: 'confirmed' })
            ))}
          </ul>
        )}
      </section>

      {/* SUPLENTES */}
      {(groups.reserves.length > 0 || canEdit) && (
        <section className="space-y-2.5">
          <div>
            <h2 className="font-display font-bold uppercase text-lg text-white leading-none">
              Suplentes <span className="text-slate-500">({groups.reserves.length})</span>
            </h2>
            <p className="mt-1 text-xs text-slate-400">Se alguém da lista faltar, o 1º suplente entra no lugar.</p>
          </div>
          {groups.reserves.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 px-4 py-5 text-center text-sm text-slate-400">
              Nenhum suplente. Use o botão "Suplente" em "Adicionar jogador à lista" ou escreva "Suplentes:" na lista importada.
            </div>
          ) : (
            <ol className="rounded-xl bg-[#131613] border border-sky-400/20 divide-y divide-white/[0.06]">
              {groups.reserves.map((p, i) => (
                <li key={p.id} className="flex items-center justify-between gap-2 px-3.5 py-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 text-center font-display font-bold text-sky-300 tabular-nums">{i + 1}</span>
                    <PlayerAvatar player={p} size={26} />
                    <span className="text-sm text-white truncate">{playerLabel(p)}</span>
                    {p.position === 'Goleiro' && <GkTag />}
                  </div>
                  {canEdit && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        disabled={busyAction}
                        onClick={() => runAction(() => babaService.promoteReserve(pelada.id, p.id), `${playerLabel(p)} entrou na lista`)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-lime-400/40 text-lime-300 hover:bg-lime-400/10 text-xs font-semibold cursor-pointer disabled:opacity-40"
                        aria-label={`Colocar ${playerLabel(p)} na lista principal`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" /> Entrar
                      </button>
                      <button
                        disabled={busyAction}
                        onClick={() =>
                          runAction(() =>
                            babaService.setReserves(pelada.id, (pelada.reservePlayerIds ?? []).filter((id) => id !== p.id))
                          )
                        }
                        className="p-2 -mr-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-white/[0.06] cursor-pointer disabled:opacity-40"
                        aria-label={`Tirar ${playerLabel(p)} da suplência`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      {leaving && (
        <Modal title="Quem entra no lugar?" onClose={() => setLeaving(null)}>
          <div className="p-4 sm:p-5 space-y-3">
            <p className="text-sm text-slate-300">
              <strong className="text-white">{playerLabel(leaving)}</strong> sai da lista. Escolha o suplente que entra no lugar
              {Object.values(pelada.lineRosters).some((ids) => ids.includes(leaving.id)) && ' (ele também fica no time de quem saiu)'}:
            </p>
            <ol className="rounded-xl bg-[#131613] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden">
              {groups.reserves.map((r, i) => (
                <li key={r.id}>
                  <button
                    disabled={busyAction}
                    onClick={async () => {
                      const res = await runAction(
                        () => babaService.promoteReserve(pelada.id, r.id, leaving.id),
                        `${playerLabel(r)} entrou no lugar de ${playerLabel(leaving)}`
                      );
                      if (res) setLeaving(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-3 text-left hover:bg-white/[0.04] cursor-pointer disabled:opacity-50"
                  >
                    <span className="w-5 text-center font-display font-bold text-sky-300">{i + 1}</span>
                    <PlayerAvatar player={r} size={30} />
                    <span className="flex-1 text-base font-semibold text-white truncate">{playerLabel(r)}</span>
                    <span className="shrink-0 px-2.5 py-1.5 rounded-lg bg-lime-400 text-slate-950 text-xs font-bold">Entra</span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              disabled={busyAction}
              onClick={async () => {
                const res = await setFor(leaving.id, 'declined');
                if (res) setLeaving(null);
              }}
              className="w-full py-3 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:bg-white/[0.06] cursor-pointer disabled:opacity-40"
            >
              Só tirar da lista (ninguém entra)
            </button>
          </div>
        </Modal>
      )}

      {/* ADICIONAR JOGADORES (admin): pendentes e ausentes ficam recolhidos */}
      {canEdit && others.length > 0 && (
        <section className="rounded-xl border border-white/[0.08] overflow-hidden">
          <button
            type="button"
            onClick={() => setAddOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.03] cursor-pointer"
            aria-expanded={addOpen}
          >
            <span className="inline-flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-lime-400" /> Adicionar jogador à lista ({others.length})
            </span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition ${addOpen ? 'rotate-180' : ''}`} />
          </button>
          {addOpen && (
            <ul className="border-t border-white/[0.06] divide-y divide-white/[0.06] animate-fade-in">
              {others.map(({ p, st }) => (
                PlayerRow({ p, status: st })
              ))}
            </ul>
          )}
        </section>
      )}

      {/* AÇÕES DO ADMIN: fixas no rodapé */}
      {canEdit && (
        <div className="sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 z-10">
          <div className="flex gap-2 p-2 rounded-xl bg-[#0E110E]/95 border border-white/10 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.8)] backdrop-blur">
            <button
              onClick={() => {
                setImportOpen((v) => !v);
                if (!importOpen) window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border text-sm font-semibold transition cursor-pointer ${
                importOpen ? 'border-lime-400 text-lime-300' : 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
              }`}
            >
              <ClipboardPaste className="w-4 h-4" /> Importar lista
            </button>
            {onGoToTeams && (
              <button
                onClick={onGoToTeams}
                disabled={groups.confirmed.length < 2}
                title={groups.confirmed.length < 2 ? 'São necessários pelo menos 2 confirmados' : undefined}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-lime-400 hover:bg-lime-300 text-slate-950 text-sm font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Ir para os times <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
