import type { Pelada, Player } from '../types/domain';

/**
 * Goleiro de uma linha: quem foi escolhido para o gol nesta pelada ou, se ninguém
 * foi escolhido, o primeiro jogador cadastrado como Goleiro na linha.
 */
export function lineKeeperId(pelada: Pelada, lineId: string, roster: Player[]): string | undefined {
  const chosen = pelada.lineKeepers?.[lineId];
  if (chosen && roster.some((p) => p.id === chosen)) return chosen;
  return roster.find((p) => p.position === 'Goleiro')?.id;
}
