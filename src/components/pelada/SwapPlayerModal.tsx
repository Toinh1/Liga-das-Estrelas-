import React, { useState } from 'react';
import { ArrowLeftRight, ChevronDown, Search, UserPlus } from 'lucide-react';
import { useBaba } from '../../context/BabaContext';
import { babaService } from '../../services/babaService';
import type { LineTeam, Pelada, Player } from '../../types/domain';
import { applySubstitution } from '../../utils/substitution';
import { GkTag, LevelBadge, Modal, PlayerAvatar, inputClass, playerLabel } from '../ui';

/**
 * Trocar ou substituir um jogador já escalado:
 * 1. Troca com alguém do MESMO NÍVEL de outra linha (um no lugar do outro);
 * 2. Substituição por quem está fora (quem sai deixa a pelada).
 */
export const SwapPlayerModal: React.FC<{
  pelada: Pelada;
  lines: LineTeam[];
  rosters: Record<string, string[]>;
  player: Player;
  /** Prévia do sorteio (ainda não salva): a troca só muda a prévia */
  onDraftChange?: (next: Record<string, string[]>) => void;
  onClose: () => void;
}> = ({ pelada, lines, rosters, player, onDraftChange, onClose }) => {
  const { snapshot, runAction, busyAction, pushToast } = useBaba();
  const [showOtherLevels, setShowOtherLevels] = useState(false);
  const [showOutside, setShowOutside] = useState(false);
  const [query, setQuery] = useState('');
  if (!snapshot) return null;

  const lineOf = new Map<string, LineTeam>();
  for (const l of lines) for (const id of rosters[l.id] || []) lineOf.set(id, l);
  const myLine = lineOf.get(player.id);
  const hasMatches = snapshot.matches.some((m) => m.peladaId === pelada.id);
  const byLevelDistance = (a: Player, b: Player) =>
    Math.abs(a.skillLevel - player.skillLevel) - Math.abs(b.skillLevel - player.skillLevel) ||
    playerLabel(a).localeCompare(playerLabel(b), 'pt-BR');

  // Jogadores de OUTRAS linhas
  const others = snapshot.players
    .filter((p) => lineOf.has(p.id) && lineOf.get(p.id) !== myLine)
    .sort((a, b) => lines.indexOf(lineOf.get(a.id)!) - lines.indexOf(lineOf.get(b.id)!) || byLevelDistance(a, b));
  const sameLevel = others.filter((p) => p.skillLevel === player.skillLevel);
  const otherLevels = others.filter((p) => p.skillLevel !== player.skillLevel).sort(byLevelDistance);

  // Quem está FORA das linhas: confirmados sem time primeiro, depois o resto do elenco
  const confirmedSet = new Set(pelada.confirmedPlayerIds);
  const reserveOrder = new Map((pelada.reservePlayerIds ?? []).map((id, i) => [id, i]));
  const rank = (p: Player) => (reserveOrder.has(p.id) ? 0 : confirmedSet.has(p.id) ? 1 : 2);
  const q = query.trim().toLowerCase();
  const outside = snapshot.players
    .filter((p) => !lineOf.has(p.id) && (p.active || confirmedSet.has(p.id)))
    .filter((p) => !q || playerLabel(p).toLowerCase().includes(q) || p.name.toLowerCase().includes(q))
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        (reserveOrder.get(a.id) ?? 0) - (reserveOrder.get(b.id) ?? 0) ||
        byLevelDistance(a, b)
    );

  const doSwap = async (target: Player) => {
    const fromOutside = !lineOf.has(target.id);
    const msg = fromOutside
      ? `${playerLabel(target)} entra no lugar de ${playerLabel(player)}`
      : `${playerLabel(player)} ⇄ ${playerLabel(target)}`;
    if (onDraftChange) {
      try {
        onDraftChange(applySubstitution(rosters, lines.map((l) => l.id), player.id, target.id).rosters);
        pushToast(msg);
        onClose();
      } catch (e) {
        pushToast((e as Error).message, undefined, 'error');
      }
      return;
    }
    if (fromOutside && !window.confirm(`${playerLabel(player)} sai da pelada e ${playerLabel(target)} entra no time. Confirmar?`)) return;
    const res = await runAction(() => babaService.substitutePlayer(pelada.id, player.id, target.id), msg);
    if (res) onClose();
  };

  const Row = (p: Player, action: 'swap' | 'in') => {
    const l = lineOf.get(p.id);
    return (
      <li key={p.id}>
        <button
          type="button"
          disabled={busyAction}
          onClick={() => doSwap(p)}
          className="w-full flex items-center gap-2.5 px-3 py-3 text-left hover:bg-white/[0.04] transition cursor-pointer disabled:opacity-50"
        >
          <LevelBadge level={p.skillLevel} />
          <PlayerAvatar player={p} size={30} />
          <div className="min-w-0 flex-1">
            <div className="text-base font-semibold text-white truncate flex items-center gap-1.5">
              <span className="truncate">{playerLabel(p)}</span>
              {p.position === 'Goleiro' && <GkTag />}
            </div>
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              {l ? (
                <>
                  <span className="w-2.5 h-2.5 rounded-sm border border-white/25" style={{ backgroundColor: l.colorHex }} />
                  {l.name}
                </>
              ) : reserveOrder.has(p.id) ? (
                <span className="text-sky-300 font-semibold">Suplente {reserveOrder.get(p.id)! + 1}</span>
              ) : confirmedSet.has(p.id) ? (
                'Confirmado, sem time'
              ) : (
                'Não estava na lista'
              )}
            </div>
          </div>
          <span
            className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold ${
              action === 'swap' ? 'bg-lime-400 text-slate-950' : 'bg-sky-400/15 text-sky-200 border border-sky-400/40'
            }`}
          >
            {action === 'swap' ? (
              <>
                <ArrowLeftRight className="w-3.5 h-3.5" /> Trocar
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" /> Entra
              </>
            )}
          </span>
        </button>
      </li>
    );
  };

  const listCls = 'rounded-xl bg-[#131613] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden';
  const toggleCls =
    'w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl border border-white/10 text-sm font-semibold text-slate-200 hover:bg-white/[0.04] cursor-pointer';

  return (
    <Modal title="Trocar ou substituir" onClose={onClose}>
      <div className="p-4 sm:p-5 space-y-5">
        {/* Quem sai */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
          <PlayerAvatar player={player} size={40} />
          <div className="min-w-0">
            <div className="text-lg font-bold text-white truncate">{playerLabel(player)}</div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <LevelBadge level={player.skillLevel} />
              {myLine && (
                <>
                  <span className="w-3 h-3 rounded-sm border border-white/25" style={{ backgroundColor: myLine.colorHex }} />
                  {myLine.name}
                </>
              )}
            </div>
          </div>
        </div>

        {hasMatches && !onDraftChange && (
          <p className="text-xs text-amber-200 leading-relaxed">
            Os jogos já registrados não mudam. A troca vale a partir do próximo jogo.
          </p>
        )}

        {/* 1. Mesmo nível */}
        <section className="space-y-2">
          <h3 className="font-display font-bold uppercase text-base text-white">
            Trocar com o mesmo nível <span className="text-slate-500">(N{player.skillLevel})</span>
          </h3>
          {sameLevel.length ? (
            <ul className={listCls}>{sameLevel.map((p) => Row(p, 'swap'))}</ul>
          ) : (
            <p className="text-sm text-slate-400">Nenhum jogador nível {player.skillLevel} nas outras linhas.</p>
          )}
          {otherLevels.length > 0 && (
            <>
              <button type="button" onClick={() => setShowOtherLevels((v) => !v)} className={toggleCls} aria-expanded={showOtherLevels}>
                Trocar com outro nível ({otherLevels.length})
                <ChevronDown className={`w-4 h-4 transition ${showOtherLevels ? 'rotate-180' : ''}`} />
              </button>
              {showOtherLevels && <ul className={listCls}>{otherLevels.map((p) => Row(p, 'swap'))}</ul>}
            </>
          )}
        </section>

        {/* 2. Substituir por quem está fora */}
        {!onDraftChange ? (
          <section className="space-y-2">
            <button type="button" onClick={() => setShowOutside((v) => !v)} className={toggleCls} aria-expanded={showOutside}>
              <span className="text-left">
                Substituir por quem está fora
                <span className="block text-xs font-normal text-slate-500">{playerLabel(player)} sai da pelada</span>
              </span>
              <ChevronDown className={`w-4 h-4 shrink-0 transition ${showOutside ? 'rotate-180' : ''}`} />
            </button>
            {showOutside && (
              <>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar jogador"
                    className={`${inputClass} pl-9`}
                  />
                </div>
                {outside.length ? (
                  <ul className={`${listCls} max-h-80 overflow-y-auto`}>{outside.map((p) => Row(p, 'in'))}</ul>
                ) : (
                  <p className="text-sm text-slate-400">
                    Ninguém encontrado. Cadastre o jogador em "Jogadores" ou importe na aba Presença.
                  </p>
                )}
              </>
            )}
          </section>
        ) : (
          <p className="text-xs text-slate-500">Para substituir por alguém de fora, confirme o sorteio primeiro.</p>
        )}
      </div>
    </Modal>
  );
};
