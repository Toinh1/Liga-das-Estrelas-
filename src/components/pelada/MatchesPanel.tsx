import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Edit3, Flag, Plus, Swords, Timer, Trash2, X } from 'lucide-react';
import { useBaba } from '../../context/BabaContext';
import { babaService } from '../../services/babaService';
import type { LineTeam, MatchRecord, MatchScorerEntry, Pelada, Player } from '../../types/domain';
import { computePeladaStandings, findTopTie } from '../../utils/statsEngine';
import { StandingsTable } from '../StandingsTable';
import { LevelBadge, playerLabel } from '../ui';
import { lineKeeperId } from '../../utils/keepers';
import { MatchEditorModal } from './MatchEditorModal';
import { elapsedOf, formatClock, loadLive, type LiveMatchState } from './liveMatch';

/** Relógio da partida em andamento (atualiza a cada segundo). */
const LiveClock: React.FC<{ live: LiveMatchState }> = ({ live }) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!live.runningSince) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [live.runningSince]);
  return <span className="tabular-nums">{formatClock(elapsedOf(live, now))}</span>;
};

const shortLine = (l?: LineTeam) => (l ? l.name.replace(/^linha\s+/i, '') : 'Linha removida');

export const MatchesPanel: React.FC<{ pelada: Pelada; onClosePelada?: () => void; hint?: React.ReactNode }> = ({
  pelada,
  onClosePelada,
  hint,
}) => {
  const { snapshot, isAdmin, runAction, busyAction } = useBaba();
  const [editor, setEditor] = useState<{ match?: MatchRecord; preset?: { homeLineId: string; awayLineId: string } } | null>(null);
  const [tieOpen, setTieOpen] = useState(false);
  
  // Estado para controlar se está rolando para baixo
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const lastScrollY = useRef(0);

  // Detecta direção do scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current && currentScrollY > 50;
      
      setIsScrollingDown(scrollingDown);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const lines = useMemo(() => {
    if (!snapshot) return [] as LineTeam[];
    const byId = new Map(snapshot.lines.map((l) => [l.id, l]));
    return pelada.participatingLineIds.map((id) => byId.get(id)).filter((l): l is LineTeam => Boolean(l));
  }, [snapshot, pelada.participatingLineIds]);

  if (!snapshot) return null;

  const isFinished = pelada.status === 'finished';
  const canEdit = isAdmin && !isFinished;
  const standings = computePeladaStandings(pelada, snapshot.lines, snapshot.matches);
  const roundMatches = snapshot.matches
    .filter((m) => m.peladaId === pelada.id)
    .sort((a, b) => b.orderIndex - a.orderIndex);
  const lineMap = new Map(snapshot.lines.map((l) => [l.id, l]));
  const playerMap = new Map(snapshot.players.map((p) => [p.id, p]));
  const allLines = [...lines, ...snapshot.lines.filter((l) => !lines.includes(l))];

  // Empate em tudo no 1º lugar: não encerra sem jogo de desempate
  const tie = canEdit ? findTopTie(standings) : [];
  const tieLabel = tie.map((t) => shortLine(lineMap.get(t.lineId))).join(' × ');

  // Partida com cronômetro em andamento neste aparelho (sobrevive a fechar a janela)
  const live = canEdit && !editor ? loadLive(pelada.id) : null;

  const names = (entries: MatchScorerEntry[]) =>
    entries.map((e) => `${playerLabel(playerMap.get(e.playerId))}${e.count > 1 ? ` (${e.count})` : ''}`).join(', ');

  return (
    <div className="space-y-6">
      {/* 1. CLASSIFICAÇÃO */}
      <StandingsTable rows={standings} finished={isFinished} title="Classificação da Pelada" />

      {/* Times da pelada, bem compactos (no lugar da dica do passo); sem times ainda, mostra a dica */}
      {lines.some((l) => (pelada.lineRosters[l.id] ?? []).length > 0) ? (
        <section className="rounded-xl bg-surface border border-line shadow-card p-2.5">
          <h3 className="px-1 pb-2.5 text-[15px] font-semibold text-white">Times da Pelada</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {lines.map((l, idx) => {
              const roster = (pelada.lineRosters[l.id] ?? [])
                .map((id) => playerMap.get(id))
                .filter((p): p is Player => Boolean(p));
              const gk = lineKeeperId(pelada, l.id, roster);
              // Admin: em sequência de nível (1 → 6). Jogador: goleiro primeiro (sem revelar níveis pela ordem)
              const ordered = isAdmin
                ? [...roster].sort((a, b) => a.skillLevel - b.skillLevel || playerLabel(a).localeCompare(playerLabel(b), 'pt-BR'))
                : gk
                ? [...roster.filter((p) => p.id === gk), ...roster.filter((p) => p.id !== gk)]
                : roster;
              return (
                <div
                  key={l.id}
                  className="min-w-0 rounded-lg px-2.5 py-2.5"
                  style={{ backgroundColor: `${l.colorHex}1A`, boxShadow: `inset 3px 0 0 ${l.colorHex}` }}
                >
                  <div className="flex items-center gap-2 pl-1 mb-1.5">
                    <span
                      className="w-5 h-5 rounded-full shrink-0 inline-flex items-center justify-center text-[11px] font-bold tabular-nums ring-1 ring-inset ring-black/10"
                      style={{ backgroundColor: l.colorHex, color: l.textColorHex }}
                      aria-label={`Linha ${idx + 1}`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-[15px] font-bold text-white truncate">{l.name}</span>
                  </div>
                  <ul className="pl-1 text-[13px] leading-[1.55] text-slate-300">
                    {ordered.map((p) => (
                      <li key={p.id} className="flex items-center gap-1.5 min-w-0">
                        {/* Nível só para o admin, como na aba Times */}
                        {isAdmin && <LevelBadge level={p.skillLevel} compact />}
                        <span className="truncate">
                          {p.id === gk && <span aria-label="Goleiro">🧤 </span>}
                          {playerLabel(p)}
                        </span>
                      </li>
                    ))}
                    {ordered.length === 0 && <li className="text-slate-500">Sem jogadores</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        hint
      )}

      {/* 2. JOGOS */}
      <section className="space-y-2.5">
        <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-white leading-none">
          Jogos <span className="text-slate-500">({roundMatches.length})</span>
        </h2>
        {roundMatches.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-slate-400">
            Nenhum jogo registrado ainda.
            {canEdit && ' Toque em "Registrar jogo" lá embaixo para começar.'}
          </div>
        ) : (
          <ul className="rounded-xl bg-surface shadow-card border border-line divide-y divide-line">
            {roundMatches.map((m) => {
              const home = lineMap.get(m.homeLineId);
              const away = lineMap.get(m.awayLineId);
              const goals = [names(m.homeScorers), names(m.awayScorers)].filter(Boolean).join(' · ');
              const assists = [names(m.homeAssists), names(m.awayAssists)].filter(Boolean).join(' · ');
              const saves = [names(m.homeSaves ?? []), names(m.awaySaves ?? [])].filter(Boolean).join(' · ');
              const penSaves = [names(m.homePenaltySaves ?? []), names(m.awayPenaltySaves ?? [])].filter(Boolean).join(' · ');
              const tackles = [names(m.homeTackles ?? []), names(m.awayTackles ?? [])].filter(Boolean).join(' · ');
              const cuts = [names(m.homeCuts ?? []), names(m.awayCuts ?? [])].filter(Boolean).join(' · ');
              const homeWon = m.homeGoals > m.awayGoals;
              const awayWon = m.awayGoals > m.homeGoals;
              return (
                <li key={m.id} className="px-3.5 py-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 shrink-0 text-[11px] font-semibold text-slate-500 tabular-nums">#{m.orderIndex}</span>
                    {/* Placar: casa  2 x 1  fora */}
                    <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                      <span className={`flex items-center justify-end gap-1.5 min-w-0 text-sm ${homeWon ? 'font-bold text-white' : 'font-medium text-slate-300'}`}>
                        <span className="truncate">{shortLine(home)}</span>
                        <span className="w-3 h-3 rounded-full shrink-0 ring-1 ring-inset ring-black/10" style={{ backgroundColor: home?.colorHex }} />
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface-2 text-[17px] font-bold text-white tabular-nums leading-none">
                        {m.homeGoals}
                        <span className="text-slate-500 font-medium mx-1.5">–</span>
                        {m.awayGoals}
                      </span>
                      <span className={`flex items-center gap-1.5 min-w-0 text-sm ${awayWon ? 'font-bold text-white' : 'font-medium text-slate-300'}`}>
                        <span className="w-3 h-3 rounded-full shrink-0 ring-1 ring-inset ring-black/10" style={{ backgroundColor: away?.colorHex }} />
                        <span className="truncate">{shortLine(away)}</span>
                      </span>
                    </div>
                    {canEdit && (
                      <div className="flex items-center shrink-0">
                        <button
                          onClick={() => setEditor({ match: m })}
                          title="Corrigir resultado"
                          aria-label={`Corrigir o jogo ${m.orderIndex}`}
                          className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-surface-2 transition cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          disabled={busyAction}
                          onClick={() =>
                            window.confirm(`Excluir o jogo #${m.orderIndex}? As estatísticas serão recalculadas.`) &&
                            runAction(() => babaService.deleteMatch(m.id), 'Jogo removido')
                          }
                          title="Excluir jogo"
                          aria-label={`Excluir o jogo ${m.orderIndex}`}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-rose-400/10 hover:text-rose-400 transition-colors cursor-pointer disabled:opacity-40"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.9} />
                        </button>
                      </div>
                    )}
                  </div>
                  {(goals || assists || saves || penSaves || tackles || cuts || m.homeGoals + m.awayGoals > 0 || m.durationSec) && (
                    <div className="pl-9 text-xs text-slate-400 space-y-0.5">
                      {m.durationSec ? (
                        <p className="inline-flex items-center gap-1 text-slate-500">
                          <Timer className="w-3 h-3" /> {formatClock(m.durationSec * 1000)} de jogo
                        </p>
                      ) : null}
                      {m.homeGoals + m.awayGoals === 0 ? null : goals ? (
                        <p>
                          <span className="text-slate-500">Gols:</span> {goals}
                        </p>
                      ) : (
                        <p className="text-slate-500">Autores dos gols não informados</p>
                      )}
                      {assists && (
                        <p>
                          <span className="text-slate-500">Assist.:</span> {assists}
                        </p>
                      )}
                      {saves && (
                        <p>
                          <span className="text-slate-500">🧤 Defesas:</span> {saves}
                        </p>
                      )}
                      {penSaves && (
                        <p>
                          <span className="text-slate-500">🥅 Pênaltis defendidos:</span> {penSaves}
                        </p>
                      )}
                      {tackles && (
                        <p>
                          <span className="text-slate-500">Desarmes:</span> {tackles}
                        </p>
                      )}
                      {cuts && (
                        <p>
                          <span className="text-slate-500">Cortes:</span> {cuts}
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 3. AÇÕES DO ADMIN: fixas no rodapé, ao alcance do polegar */}
      {canEdit && lines.length >= 2 && (
        <div className={`sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 z-10 transition-all duration-300 ${isScrollingDown ? 'scale-90 opacity-70' : 'scale-100 opacity-100'}`}>
          {tieOpen && tie.length > 0 && (
            <div className="mb-2 p-3.5 rounded-xl bg-surface border border-yellow-400/40 shadow-pop animate-fade-in">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display text-lg text-yellow-300 leading-tight">Empate no 1º lugar</div>
                  <p className="mt-1 text-sm text-slate-200 leading-snug">
                    <strong>{tieLabel}</strong> estão iguais em tudo ({tie[0].points} pts, {tie[0].wins} V, saldo{' '}
                    {tie[0].goalDifference > 0 ? '+' : ''}
                    {tie[0].goalDifference}, {tie[0].goalsFor} gols). Faça um jogo de desempate para decidir a campeã.
                  </p>
                </div>
                <button
                  onClick={() => setTieOpen(false)}
                  className="p-1 -mr-1 rounded-lg text-slate-400 hover:text-white cursor-pointer shrink-0"
                  aria-label="Fechar aviso de empate"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {!live && (
                <button
                  onClick={() => {
                    setTieOpen(false);
                    setEditor({ preset: { homeLineId: tie[0].lineId, awayLineId: tie[1].lineId } });
                  }}
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-yellow-300 hover:bg-yellow-200 text-slate-950 text-sm font-bold cursor-pointer"
                >
                  <Swords className="w-4 h-4" /> Jogo de desempate: {shortLine(lineMap.get(tie[0].lineId))} × {shortLine(lineMap.get(tie[1].lineId))}
                </button>
              )}
            </div>
          )}
          <div className="flex gap-2 p-2 rounded-xl bg-surface border border-line shadow-pop">
            {live ? (
              <button
                onClick={() => setEditor({})}
                aria-label={live.finished ? 'Finalizar resultado da partida' : 'Abrir partida em andamento'}
                className="flex-1 min-w-0 flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-forest hover:bg-forest-2 text-snow transition-colors cursor-pointer"
              >
                <span className="min-w-0 flex items-center gap-2.5 text-left">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${live.finished ? 'bg-[#e3c56e]' : 'bg-[#8fd3a8]'}`}
                    aria-hidden
                  />
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-semibold truncate">
                      {live.finished ? 'Finalizar' : 'Em andamento'}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-snow/60 truncate">
                      <Timer className="w-3 h-3 shrink-0" /> Toque para abrir
                    </span>
                  </span>
                </span>
                <span className="text-lg font-bold leading-none shrink-0">
                  <LiveClock live={live} />
                </span>
              </button>
            ) : (
              <button
                onClick={() => setEditor({})}
                disabled={busyAction}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-lime-400 hover:bg-lime-500 text-slate-950 text-sm font-bold transition cursor-pointer disabled:opacity-50"
              >
                <Plus className="w-4 h-4" strokeWidth={2.6} /> Registrar jogo
              </button>
            )}
            {onClosePelada && (
              <button
                onClick={() => (tie.length ? setTieOpen(true) : onClosePelada())}
                disabled={busyAction || roundMatches.length === 0}
                title={roundMatches.length === 0 ? 'Registre pelo menos um jogo antes de encerrar' : 'Encerrar o Baba'}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-lime-400/50 text-lime-300 hover:bg-lime-400/10 text-sm font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Flag className="w-4 h-4" /> Encerrar o Baba
              </button>
            )}
          </div>
        </div>
      )}

      {editor && (
        <MatchEditorModal
          pelada={pelada}
          lines={editor.match ? allLines : lines}
          match={editor.match}
          preset={editor.preset}
          onClose={() => setEditor(null)}
        />
      )}
    </div>
  );
};
