import { useState } from 'react';
import { findMove, getResult, pickComputerMove } from '../logic';
import type { Move, MoveId, RoundResult } from '../types';

type Round = {
  playerMove: Move | undefined;
  computerMove: Move | undefined;
  result: RoundResult | null;
  pick: (id: MoveId) => void;
  reset: () => void;
};

export function useRound(): Round {
  const [playerId, setPlayerId] = useState<MoveId | null>(null);
  const [computerId, setComputerId] = useState<MoveId | null>(null);

  const playerMove = findMove(playerId);
  const computerMove = findMove(computerId);
  const result = playerId && computerId ? getResult(playerId, computerId) : null;

  function pick(id: MoveId) {
    if (result) return;
    setPlayerId(id);
    setComputerId(pickComputerMove().id);
  }

  function reset() {
    setPlayerId(null);
    setComputerId(null);
  }

  return { playerMove, computerMove, result, pick, reset };
}