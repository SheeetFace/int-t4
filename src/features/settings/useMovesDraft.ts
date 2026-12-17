import { useState } from 'react';
import { COUNT_STEP, MIN_MOVES } from '../../core/constants';
import { pickMoveEmoji } from '../../core/emoji';
import { generateMoveTitle } from '../../core/names';
import { MOVES } from '../game/constants';
import type { Move } from '../game/types';

const INITIAL: Move[] = MOVES.map((m) => ({ ...m }));

export function useMovesDraft() {
  const [draft, setDraft] = useState<Move[]>(INITIAL);

  function addMoves() {
    setDraft((prev) => {
      const next = [...prev];
      for (let i = 0; i < COUNT_STEP; i++) {
        next.push({
          id: String(Date.now() +i),
          title: generateMoveTitle(next.map((m) => m.title)),
          emoji: pickMoveEmoji(next.map((m) => m.emoji)),
        });
      }
      return next;
    });
  }
  console.log(draft)
  function removeMoves() {
    setDraft((prev) => (prev.length <= MIN_MOVES ? prev : prev.slice(0, prev.length - COUNT_STEP)));
  }

  function reset() {
    setDraft(INITIAL);
  }

  return { draft, addMoves, removeMoves, reset };
}