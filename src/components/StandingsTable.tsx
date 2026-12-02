import { Trophy } from 'lucide-react';
import React from 'react';
import type { LineStanding } from '../types/domain';
import { LineBadge } from './LineBadge';
import { cardClass } from './ui';

/** Tabela de classificação: Pos, Equipe, PTS, J, V, E, D, GP, GC, SG (+ títulos opcional). */
export const StandingsTable: React.FC<{
  rows: LineStanding[];
  title: string;
  finished?: boolean;
  showTitles?: boolean;
}> = ({ rows, title, finished, showTitles }) => {
  const th = 'py-2.5 px-1 sm:px-1.5 text-center font-medium';
  const td = 'py-3 px-1 sm:px-1.5 text-center tabular-nums';
  return (
    <div className={`${cardClass} overflow-hidden`}>
      <div className="px-4 sm:px-5 py-3.5 border-b border-line flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-semibold text-white">{title}</h2>
        <span className="text-[11px] text-slate-500 shrink-0 tabular-nums">V 3 · E 1 · D 0</span>
      </div>
      {rows.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500">Sem equipes no período.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 bg-surface-2/60">
                <th className="text-left py-2.5 pl-3 sm:pl-5 pr-1 w-9 font-medium">#</th>
                <th className="text-left py-2.5 px-1.5 sm:px-2 font-medium">Equipe</th>
                {showTitles && (
                  <th className={th} title="Títulos">
                    Tít.
                  </th>
                )}
                <th className={th} title="Jogos">J</th>
                <th className={th} title="Vitórias">V</th>
                <th className={th} title="Empates">E</th>
                <th className={th} title="Derrotas">D</th>
                <th className={`hidden sm:table-cell ${th}`} title="Gols marcados">
                  GP
                </th>
                <th className={`hidden sm:table-cell ${th}`} title="Gols sofridos">
                  GC
                </th>
                <th className={th} title="Saldo de gols">SG</th>
                <th className="py-2.5 pl-1 sm:pl-1.5 pr-3 sm:pr-5 text-center font-semibold text-slate-300" title="Pontos">
                  PTS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row, idx) => {
                const isLeader = idx === 0 && row.played > 0;
                return (
                  <tr key={row.lineId}>
                    <td className="py-3 pl-3 sm:pl-5 pr-1">
                      {finished && isLeader ? (
                        <Trophy className="w-[18px] h-[18px] text-yellow-400" aria-label="Campeã" />
                      ) : (
                        <span
                          className={`inline-flex w-6 h-6 items-center justify-center rounded-md text-xs font-semibold tabular-nums ${
                            isLeader ? 'bg-lime-400 text-slate-950' : 'bg-surface-2 text-slate-300'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-1.5 sm:px-2">
                      <LineBadge line={{ ...row, lineName: row.lineName.replace(/^linha\s+/i, '') }} size="sm" />
                    </td>
                    {showTitles && <td className={`${td} font-semibold text-yellow-400`}>{row.titles || 0}</td>}
                    <td className={`${td} text-slate-300`}>{row.played}</td>
                    <td className={`${td} text-slate-300`}>{row.wins}</td>
                    <td className={`${td} text-slate-300`}>{row.draws}</td>
                    <td className={`${td} text-slate-300`}>{row.losses}</td>
                    <td className={`hidden sm:table-cell ${td} text-slate-400`}>{row.goalsFor}</td>
                    <td className={`hidden sm:table-cell ${td} text-slate-400`}>{row.goalsAgainst}</td>
                    <td className={`${td} text-slate-300`}>
                      {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                    </td>
                    <td className="py-3 pl-1 sm:pl-1.5 pr-3 sm:pr-5 text-center text-[15px] font-bold text-white tabular-nums">
                      {row.points}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
