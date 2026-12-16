import type { Move, MoveId, RoundResult } from './types';

export const MOVES: Move[] = [
  { id: 'rock', title: 'Rock', emoji: '✊' },
  { id: 'paper', title: 'Paper', emoji: '✋' },
  { id: 'scissors', title: 'Scissors', emoji: '✌️' },
];

export const BEATS: Record<MoveId, MoveId> = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
};

export const RESULT_TITLE: Record<RoundResult, string> = {
  win: 'You win!',
  lose: 'You lose!',
  draw: "Draw!",
};