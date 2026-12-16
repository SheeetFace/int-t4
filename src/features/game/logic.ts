import { BEATS, MOVES } from './constants';
import type { Move, MoveId, RoundResult } from './types';

export function getResult(player: MoveId, computer: MoveId): RoundResult {
  if (player === computer) return 'draw';
  return BEATS[player] === computer ? 'win' : 'lose';
}

export function pickComputerMove(): Move {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

export function findMove(id: MoveId | null): Move | undefined {
  return MOVES.find((m) => m.id === id);
}