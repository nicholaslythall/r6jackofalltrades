import { teams, type Operator } from './roster';

export type Wins = Partial<Record<string, number>>;
type StorageState = { wins: Wins; available: boolean };

export const storagePrefix = 'siege-jack-of-all-trades.v1.';
const allOperators = teams.flatMap(team => [...team.ops, team.recruit]);

export function saveWin(id: string, timestamp: number | undefined) {
  if (timestamp === undefined) localStorage.removeItem(storagePrefix + id);
  else localStorage.setItem(storagePrefix + id, String(timestamp));
}

export function readWins(): StorageState {
  const wins: Wins = {};
  try {
    for (const { id } of allOperators) {
      const saved = Number(localStorage.getItem(storagePrefix + id));
      if (saved > 0 && saved <= 8.64e15) wins[id] = saved;
    }
    return { wins, available: true };
  } catch {
    return { wins, available: false };
  }
}

export function compareWins(left: Operator, right: Operator, wins: Wins) {
  const leftTime = wins[left.id] ?? 0;
  const rightTime = wins[right.id] ?? 0;
  return Number(Boolean(leftTime)) - Number(Boolean(rightTime)) || rightTime - leftTime;
}
