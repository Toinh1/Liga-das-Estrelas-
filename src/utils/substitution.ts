/**
 * Troca / substituição de jogadores entre as linhas de uma pelada.
 * - `inId` está em outra linha  → TROCA: um vai no lugar do outro (mesma posição na lista).
 * - `inId` não está em nenhuma linha → SUBSTITUIÇÃO: entra no lugar de `outId`, que sai do time.
 */
export interface SubstitutionResult {
  rosters: Record<string, string[]>;
  /** true quando quem entra veio de fora das linhas (substituição) */
  fromOutside: boolean;
  outLineId: string;
  inLineId?: string;
}

export function applySubstitution(
  rosters: Record<string, string[]>,
  lineIds: string[],
  outId: string,
  inId: string
): SubstitutionResult {
  if (outId === inId) throw new Error('Escolha outro jogador.');
  const next: Record<string, string[]> = {};
  for (const lid of lineIds) next[lid] = [...(rosters[lid] || [])];
  const outLineId = lineIds.find((lid) => next[lid].includes(outId));
  if (!outLineId) throw new Error('Esse jogador não está em nenhuma linha.');
  const inLineId = lineIds.find((lid) => next[lid].includes(inId));
  if (inLineId === outLineId) throw new Error('Os dois já estão na mesma linha.');

  const outIdx = next[outLineId].indexOf(outId);
  next[outLineId][outIdx] = inId;
  if (inLineId) {
    const inIdx = next[inLineId].indexOf(inId);
    next[inLineId][inIdx] = outId;
  }
  return { rosters: next, fromOutside: !inLineId, outLineId, inLineId };
}
