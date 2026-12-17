import type { Move, MoveId } from './types';

export function pickComputerMove(moves: Move[]): Move {
  return moves[Math.floor(Math.random() * moves.length)];
}

export function findMove(moves: Move[],id: MoveId | null): Move | undefined {
  return moves.find((m) => m.id === id);
}