import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CalendarDays, Check, ChevronDown, ChevronRight, Clock, Crown, Flame, Trophy, X } from 'lucide-react';
import { HorizontalBars, StackedBarChart } from '../components/charts';
import { PlayerAvatar, playerLabel } from '../components/ui';
import { useBaba } from '../context/BabaContext';
import { getPeladaProgress, type PeladaProgress } from '../components/pelada/PeladaSteps';
import type { Pelada } from '../types/domain';
import { computePeriodAwards, fmtPts } from '../utils/awardsEngine';
import {
  computePlayersStatsForPeladas,
  filterPeladasByPeriod,
  formatMonthKey,
  listMonthsWithPeladas,
  pickCurrentPelada,
  playedPeladaIds,
  todayISO,
  type PeriodFilter,
} from '../utils/statsEngine';

/** Status em linguagem simples, de acordo com a etapa da pelada. */
function statusText(p: Pelada, progress: PeladaProgress): { text: string; cls: string } {
  if (p.status === 'finished') return { text: 'Encerrada', cls: 'bg-white/[0.06] text-slate-400' };
  if (progress.matchesDone) return { text: 'Em jogo', cls: 'bg-lime-400/12 text-lime-300' };
  if (progress.teamsDone) return { text: 'Times prontos', cls: 'bg-sky-400/12 text-sky-300' };
  if (progress.presenceDone) return { text: 'Sorteando', cls: 'bg-yellow-400/15 text-yellow-300' };
  return { text: 'Confirmando', cls: 'bg-orange-400/15 text-orange-300' };
}

const STEP_CTA: Record<string, string> = {
  presenca: 'Marcar presença',
  times: 'Sortear os times',
  jogos: 'Registrar os jogos',
};

/** "2026-12-02" → { weekday: 'QUA', day: '02', month: 'DEZ', long: 'Quarta, 02 dez' } */
const dateParts = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  const clean = (x: string) => x.replace('.', '').slice(0, 3).toUpperCase();
  const wd = d.toLocaleDateString('pt-BR', { weekday: 'long' }).split('-')[0];
  const month = clean(d.toLocaleDateString('pt-BR', { month: 'short' }));
  return {
    weekday: clean(d.toLocaleDateString('pt-BR', { weekday: 'short' })),
    day: iso.slice(8, 10),
    month,
    long: `${wd.charAt(0).toUpperCase()}${wd.slice(1)}, ${iso.slice(8, 10)} ${month.toLowerCase()}`,
  };
};

const sectionTitle = 'text-[17px] font-semibold tracking-[-0.01em] text-white leading-none';
const card = 'rounded-xl bg-surface shadow-card border border-line';

export const DashboardPage: React.FC = () => {
  const {
    user,
    isAdmin,
    snapshot,
    playerStatsMap,
    setSelectedPeladaId,
    setActiveSection,
    openPlayerProfile,
  } = useBaba();

  const months = useMemo(() => (snapshot ? listMonthsWithPeladas(snapshot.peladas) : []), [snapshot]);
  const currentMonth = todayISO().slice(0, 7);
  const [month, setMonth] = useState<string>(() => (months.includes(currentMonth) ? currentMonth : 'all'));

  const view = useMemo(() => {
    if (!snapshot) return null;
    const activeSeason = snapshot.seasons.find((s) => s.status === 'active');
    const scope: PeriodFilter = activeSeason ? { kind: 'season', seasonId: activeSeason.id } : { kind: 'all' };
    const scopePeladas = filterPeladasByPeriod(snapshot.peladas, snapshot.seasons, scope);
    const scopeStats = activeSeason
      ? computePlayersStatsForPeladas(snapshot.players, scopePeladas, snapshot.lines, snapshot.matches, snapshot.goals, snapshot.awards)
      : playerStatsMap;

    const lastMonth = months[0];
    const monthPeladas = lastMonth ? filterPeladasByPeriod(snapshot.peladas, snapshot.seasons, { kind: 'month', month: lastMonth }) : [];
    const monthStats = computePlayersStatsForPeladas(snapshot.players, monthPeladas, snapshot.lines, snapshot.matches, snapshot.goals, snapshot.awards);
    const craque = lastMonth
      ? computePeriodAwards({
          kind: 'month',
          statsMap: monthStats,
          votingSummaries: snapshot.votingSummaries,
          peladaIds: playedPeladaIds(monthPeladas, snapshot.matches),
        }).find((a) => a.id === 'craque')
      : undefined;

    const stats = Object.values(scopeStats);
    const topBy = (fn: (s: (typeof stats)[number]) => number, n = 5) =>
      [...stats].filter((s) => fn(s) > 0).sort((a, b) => fn(b) - fn(a)).slice(0, n);

    const chart = [...snapshot.peladas]
      .filter((p) => p.status !== 'open')
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-12)
      .map((p) => {
        const ms = snapshot.matches.filter((m) => m.peladaId === p.id);
        return {
          label: `${p.date.slice(8, 10)}/${p.date.slice(5, 7)}`,
          title: p.title,
          values: { goals: ms.reduce((acc, m) => acc + m.homeGoals + m.awayGoals, 0), matches: ms.length },
        };
      });

    return {
      scopeLabel: activeSeason ? activeSeason.name : 'todo o histórico',
      topScorers: topBy((s) => s.goals),
      topWinners: topBy((s) => s.matchWins),
      craque,
      lastMonth,
      chart,
    };
  }, [snapshot, playerStatsMap, months]);

  if (!snapshot || !user || !view) return null;

  const playerMap = new Map(snapshot.players.map((p) => [p.id, p]));
  const lineMap = new Map(snapshot.lines.map((l) => [l.id, l]));
  const activePlayers = snapshot.players.filter((p) => p.active).length;
  const nextPelada = pickCurrentPelada(snapshot.peladas);
  const myStatus = nextPelada
    ? nextPelada.confirmedPlayerIds.includes(user.playerId)
      ? 'confirmed'
      : nextPelada.declinedPlayerIds.includes(user.playerId)
      ? 'declined'
      : 'pending'
    : null;
  const nextProgress = nextPelada ? getPeladaProgress(nextPelada, snapshot.matches) : null;
  const openPeladas = snapshot.peladas.filter((p) => p.status !== 'finished');

  // Feed agrupado por mês
  const feed = (month === 'all' ? snapshot.peladas : snapshot.peladas.filter((p) => p.date.startsWith(month)));
  const groups: { key: string; items: Pelada[] }[] = [];
  for (const p of feed) {
    const key = p.date.slice(0, 7);
    const g = groups.find((x) => x.key === key);
    if (g) g.items.push(p);
    else groups.push({ key, items: [p] });
  }

  const openPelada = (id: string) => {
    setSelectedPeladaId(id);
    setActiveSection('hoje');
  };

  const highlights = [
    {
      icon: Flame,
      iconCls: 'text-lime-400',
      tileCls: 'bg-lime-400/12',
      title: 'Artilheiro',
      ids: view.topScorers[0] ? view.topScorers.filter((s) => s.goals === view.topScorers[0].goals).map((s) => s.playerId) : [],
      value: `${view.topScorers[0]?.goals ?? 0}`,
      sub: view.scopeLabel,
    },
    {
      icon: Trophy,
      iconCls: 'text-sky-300',
      tileCls: 'bg-sky-400/12',
      title: 'Mais vitórias',
      ids: view.topWinners[0] ? view.topWinners.filter((s) => s.matchWins === view.topWinners[0].matchWins).map((s) => s.playerId) : [],
      value: `${view.topWinners[0]?.matchWins ?? 0}`,
      sub: view.scopeLabel,
    },
    {
      icon: Crown,
      iconCls: 'text-yellow-300',
      tileCls: 'bg-yellow-400/15',
      title: 'Craque do mês',
      ids: view.craque?.winnerPlayerIds ?? [],
      value: `${fmtPts(view.craque?.value ?? 0)} pts`,
      sub: view.lastMonth ? formatMonthKey(view.lastMonth) : '',
    },
  ];

  return (
    <div className="space-y-7">

      {/* PRÓXIMA PELADA */}
      {nextPelada && nextProgress && (() => {
        const d = dateParts(nextPelada.date);
        const steps = [
          { id: 'presenca', label: 'Presença', done: nextProgress.presenceDone },
          { id: 'times', label: 'Times', done: nextProgress.teamsDone },
          { id: 'jogos', label: 'Jogos', done: nextProgress.matchesDone },
          { id: 'encerrar', label: 'Encerrar', done: false },
        ];
        const currentId = nextProgress.matchesDone ? 'encerrar' : nextProgress.current;
        return (
          <section
            aria-labelledby="proxima-pelada"
            className="on-forest -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 px-4 sm:px-6 pt-3 sm:pt-5 bg-[linear-gradient(var(--c-forest)_0,var(--c-forest)_6.5rem,transparent_6.5rem)] lg:bg-none lg:mx-0 lg:mt-0 lg:p-0"
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <h2 id="proxima-pelada" className="text-[15px] font-medium text-snow/70 lg:text-[17px] lg:font-semibold lg:text-white leading-none">Próxima pelada</h2>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-snow/70 lg:text-slate-400 tabular-nums">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden />
                {d.long}
              </span>
            </div>
            <div className={`${card} shadow-pop sm:shadow-card p-4 sm:p-5`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] text-white leading-tight truncate">{nextPelada.title}</h3>
                  <p className="flex items-center gap-1.5 text-[13px] text-slate-400 mt-1 truncate">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden />
                    {nextPelada.time}
                    {nextPelada.location ? ` · ${nextPelada.location}` : ''}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[26px] font-bold tracking-[-0.02em] leading-none text-white tabular-nums">
                    {nextPelada.confirmedPlayerIds.length}
                    <span className="text-slate-500 text-base font-semibold">/{activePlayers}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">confirmados</p>
                </div>
              </div>

              {/* Etapas: linha fina com rótulos */}
              <ol className="grid grid-cols-4 gap-1 mt-5" aria-label="Etapas da pelada">
                {steps.map((s) => {
                  const isCurrent = s.id === currentId;
                  return (
                    <li key={s.id} aria-current={isCurrent ? 'step' : undefined} className="min-w-0">
                      <span
                        className={`block h-1 rounded-full ${
                          s.done ? 'bg-lime-400' : isCurrent ? 'bg-lime-400/30' : 'bg-surface-3'
                        }`}
                      />
                      <span
                        className={`mt-2 flex items-center gap-1 text-xs truncate ${
                          s.done ? 'text-lime-400 font-semibold' : isCurrent ? 'text-white font-semibold' : 'text-slate-500 font-medium'
                        }`}
                      >
                        {s.done && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.6} />}
                        {s.label}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-5">
                {isAdmin ? (
                  <button
                    onClick={() => openPelada(nextPelada.id)}
                    className="w-full flex items-center justify-center gap-2 h-12 rounded-lg bg-lime-400 hover:bg-lime-500 text-slate-950 text-[15px] font-semibold cursor-pointer transition-colors"
                  >
                    {nextProgress.matchesDone ? 'Continuar a pelada' : STEP_CTA[nextProgress.current]}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        myStatus === 'confirmed'
                          ? 'bg-lime-400/12 text-lime-300'
                          : myStatus === 'declined'
                          ? 'bg-rose-400/12 text-rose-300'
                          : 'bg-surface-2 text-slate-400'
                      }`}
                    >
                      {myStatus === 'confirmed' ? (
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      ) : myStatus === 'declined' ? (
                        <X className="w-3.5 h-3.5" strokeWidth={3} />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {myStatus === 'confirmed'
                        ? 'Você está na lista'
                        : myStatus === 'declined'
                        ? 'Você está fora desta pelada'
                        : 'Ainda não está na lista'}
                    </span>
                    <button
                      onClick={() => openPelada(nextPelada.id)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-lime-400 cursor-pointer"
                    >
                      Ver pelada <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })()}

      {/* AVISO: VÁRIAS PELADAS ABERTAS */}
      {isAdmin && openPeladas.length > 1 && (
        <div className="flex gap-3 px-4 py-3 rounded-xl bg-amber-400/[0.08] border border-amber-400/25">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[13px] text-amber-200 leading-relaxed">
            Existem <strong className="font-semibold">{openPeladas.length} peladas em aberto</strong>. Abra as que não vão acontecer e toque na
            lixeira para excluir, ou encerre as que já terminaram.
          </p>
        </div>
      )}

      {/* LISTA DE PELADAS (estilo tabela de jogos) */}
      <section className="space-y-2.5">
        <div className="flex items-end justify-between gap-3">
          <h2 className={sectionTitle}>Peladas</h2>
          <label className="relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-semibold text-slate-300 hover:border-slate-700 transition-colors cursor-pointer">
            {month === 'all' ? 'Todas' : formatMonthKey(month).replace('/', ' ')}
            <ChevronDown className="w-3.5 h-3.5" />
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
              aria-label="Filtrar peladas por mês"
            >
              <option value="all">Todas</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {formatMonthKey(m).replace('/', ' ')}
                </option>
              ))}
            </select>
          </label>
        </div>

        {groups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 px-4 py-8 text-center text-sm text-slate-400">
            Nenhuma pelada {month === 'all' ? 'criada ainda' : 'neste mês'}.
            {isAdmin && ' Toque em Nova pelada para criar.'}
          </div>
        ) : (
          groups.map((g) => (
            <div key={g.key} className="space-y-1.5">
              {groups.length > 1 && (
                <h3 className="text-xs font-semibold text-slate-500 pt-1">
                  {formatMonthKey(g.key).replace('/', ' ')}
                </h3>
              )}
              <ul className={`${card} divide-y divide-line overflow-hidden`}>
                {g.items.map((p) => {
                  const d = dateParts(p.date);
                  const st = statusText(p, getPeladaProgress(p, snapshot.matches));
                  const matchCount = snapshot.matches.filter((m) => m.peladaId === p.id).length;
                  const champ = p.championLineId ? lineMap.get(p.championLineId) : undefined;
                  const people = p.status === 'open' ? p.confirmedPlayerIds.length : p.presentPlayerIds.length || p.confirmedPlayerIds.length;
                  return (
                    <li key={p.id}>
                      <button
                        onClick={() => openPelada(p.id)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-2 active:bg-surface-2 transition-colors cursor-pointer"
                      >
                        <div className="w-11 shrink-0 flex flex-col items-center justify-center leading-none border-r border-line pr-3 -mr-0.5">
                          <div className="text-[17px] font-bold tracking-[-0.02em] text-white tabular-nums">{d.day}</div>
                          <div className="text-[10px] font-semibold text-slate-500 mt-1">{d.month}</div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[15px] font-semibold text-white truncate">{p.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5 truncate">
                            {p.time} · {people} {p.status === 'open' ? 'confirmados' : 'atletas'}
                            {matchCount > 0 ? ` · ${matchCount} ${matchCount === 1 ? 'jogo' : 'jogos'}` : ''}
                          </div>
                        </div>
                        {champ ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-2 text-xs font-semibold text-slate-200 shrink-0">
                            <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                            <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: champ.colorHex }} />
                            {champ.name.replace(/^Linha\s+/i, '')}
                          </span>
                        ) : (
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${st.cls}`}>
                            {st.text}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </section>

      {/* NÚMEROS DO BABA: uma faixa só, sem cartões repetidos */}
      <section aria-label="Números do baba" className={`${card} grid grid-cols-4 divide-x divide-line`}>
        {[
          { value: activePlayers, label: 'jogadores' },
          { value: snapshot.peladas.filter((p) => p.status === 'finished').length, label: 'realizadas' },
          { value: openPeladas.length, label: 'em aberto' },
          { value: snapshot.matches.length, label: 'partidas' },
        ].map((s) => (
          <div key={s.label} className="px-2 py-4 text-center">
            <div className="text-[22px] font-bold tracking-[-0.02em] text-white leading-none tabular-nums">{s.value}</div>
            <div className="text-xs text-slate-400 mt-2">{s.label}</div>
          </div>
        ))}
      </section>

      {/* LÍDERES */}
      <section className="space-y-2.5">
        <div className="flex items-end justify-between gap-3">
          <h2 className={sectionTitle}>Líderes</h2>
          <button onClick={() => setActiveSection('ranking')} className="inline-flex items-center gap-0.5 text-sm font-semibold text-lime-400 cursor-pointer">
            Ver ranking <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <ul className={`${card} divide-y divide-line overflow-hidden`}>
          {highlights.map((h) => {
            const players = h.ids.map((id) => playerMap.get(id)).filter(Boolean);
            const Icon = h.icon;
            return (
              <li key={h.title}>
                <button
                  onClick={() => players[0] && openPlayerProfile(players[0]!.id)}
                  disabled={!players.length}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left enabled:hover:bg-surface-2 transition-colors enabled:cursor-pointer"
                >
                  <span className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${h.tileCls}`}>
                    <Icon className={`w-[18px] h-[18px] ${h.iconCls}`} />
                  </span>
                  <div className="w-[6.75rem] shrink-0">
                    <div className="text-[13px] font-semibold text-slate-300 truncate">{h.title}</div>
                    <div className="text-[11px] text-slate-500 truncate">{h.sub}</div>
                  </div>
                  <div className="flex-1 min-w-0 flex items-center gap-2">
                    {players[0] && <PlayerAvatar player={players[0]} size={26} />}
                    <span className="text-[15px] font-semibold text-white truncate">
                      {players.length === 0
                        ? 'Sem dados ainda'
                        : players.length <= 2
                        ? players.map((p) => playerLabel(p)).join(' e ')
                        : `${playerLabel(players[0])} +${players.length - 1}`}
                    </span>
                  </div>
                  {players.length > 0 && (
                    <span className="text-[17px] font-bold text-white shrink-0 tabular-nums">{h.value}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* GRÁFICOS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <section className={`${card} p-4 space-y-3`}>
          <h2 className="text-[15px] font-semibold text-white leading-none">Gols por pelada</h2>
          {view.chart.length >= 3 ? (
            <StackedBarChart
              data={view.chart}
              series={[{ key: 'goals', label: 'Gols', color: 'var(--g-400)' }]}
              emptyText="Registre jogos para ver a evolução."
            />
          ) : view.chart.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">Registre jogos para ver a evolução.</p>
          ) : (
            <ul className="divide-y divide-line">
              {view.chart.map((c) => (
                <li key={c.label + c.title} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0 truncate text-sm text-slate-300">
                    {c.title} <span className="text-slate-500">· {c.label}</span>
                  </span>
                  <span className="shrink-0 text-sm text-slate-400 tabular-nums">
                    <strong className="text-base font-bold text-white">{c.values.goals}</strong>{' '}
                    {c.values.goals === 1 ? 'gol' : 'gols'} em {c.values.matches} {c.values.matches === 1 ? 'jogo' : 'jogos'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className={`${card} p-4 space-y-3`}>
          <h2 className="text-[15px] font-semibold text-white leading-none">Artilharia</h2>
          <HorizontalBars
            rows={view.topScorers.map((s) => ({
              id: s.playerId,
              label: (
                <span className="inline-flex items-center gap-2">
                  <PlayerAvatar player={playerMap.get(s.playerId)} size={20} /> {playerLabel(playerMap.get(s.playerId))}
                </span>
              ),
              value: s.goals,
              suffix: s.goals === 1 ? 'gol' : 'gols',
            }))}
          />
        </section>
      </div>
    </div>
  );
};
