import { Group, Stack, Title } from '@mantine/core';
import { MoveCard } from '../MoveCard/MoveCard';
import type { MoveId, Move } from '../../types';

type MovePickerProps = {
  moves: Move[]
  onPick: (id: MoveId) => void;
};

export function MovePicker({ moves, onPick }: MovePickerProps) {
  return (
    <>
      <Stack gap={4} align="center">
        <Title >Make your move ({moves.length})</Title>
      </Stack>

      <Group justify="center" gap="lg">
        {moves.map((move, i) => (
          <MoveCard key={move.id} move={move} delay={i * 70} onClick={() => onPick(move.id)} />
        ))}
      </Group>
    </>
  )
}