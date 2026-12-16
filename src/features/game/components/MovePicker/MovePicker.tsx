import { Group, Stack, Title } from '@mantine/core';
import { MOVES } from '../../constants';
import { MoveCard } from '../MoveCard/MoveCard';
import type { MoveId } from '../../types';

type MovePickerProps = {
  onPick: (id: MoveId) => void;
};

export function MovePicker({ onPick }: MovePickerProps) {
  return (
    <>
      <Stack gap={4} align="center">
        <Title >Make your move</Title>
      </Stack>

      <Group justify="center" gap="lg">
        {MOVES.map((move, i) => (
          <MoveCard key={move.id} move={move} delay={i * 70} onClick={() => onPick(move.id)} />
        ))}
      </Group>
    </>
  )
}