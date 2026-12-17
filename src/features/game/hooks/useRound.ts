import { useState, useEffect } from 'react';
import { findMove, pickComputerMove } from '../logic';
import { getRoundResult } from '../../../core/rules';
import { useMoves } from '../../../state/MovesContext';
import type { Move, MoveId, RoundResult } from '../types';

type Round = {
  moves: Move[];
  playerMove: Move | undefined;
  computerMove: Move | undefined;
  result: RoundResult | null;
  pick: (id: MoveId) => void;
  reset: () => void;
};

export function useRound(): Round {
  const { moves } = useMoves();
  const [playerId, setPlayerId] = useState<MoveId | null>(null);
  const [computerId, setComputerId] = useState<MoveId | null>(null);

  const playerMove = findMove(moves, playerId);
  const computerMove = findMove(moves, computerId);
  const result = playerMove && computerMove ? getRoundResult(moves, playerMove.id, computerMove.id) : null;

  useEffect(() => {
    setPlayerId(null);
    if (moves.length > 0) {
      setComputerId(pickComputerMove(moves).id);
    }
  }, [moves]);

  function pick(id: MoveId) {
    if (result || !computerId) return;
    setPlayerId(id);
  }

  function reset() {
    setPlayerId(null);
    if (moves.length > 0) {
      setComputerId(pickComputerMove(moves).id);
    }
  }

  return { moves, playerMove, computerMove, result, pick, reset };
}