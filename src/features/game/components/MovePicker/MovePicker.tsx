import { useState } from 'react';
import { Group, Stack, Title, Box, Text } from '@mantine/core';
import { MoveCard } from '../MoveCard/MoveCard';
import { getBeatenMoves } from '../../../../core/rules';
import type { MoveId, Move } from '../../types';

type MovePickerProps = {
  moves: Move[]
  onPick: (id: MoveId) => void;
};

export function MovePicker({ moves, onPick }: MovePickerProps) {

  const [hover, setHover] = useState<MoveId | null>(null);
  const active = moves.find((m) => m.id === hover)?.id ?? null;
  const beaten = active ? new Set(getBeatenMoves(moves, active).map((m) => m.id)) : null;

  return (
    <>
      <Stack gap={4} align="center">
        <Title >Make your move ({moves.length})</Title>
      </Stack>

      <Group justify="center" gap="lg">
        {moves.map((move, i) => {
          const isBeaten = beaten?.has(move.id) ?? false;

          return (
            <Box
              key={move.id}
              onMouseEnter={() => setHover(move.id)}
              onMouseLeave={() => setHover(null)}
              style={{
                borderRadius: 16,
                boxShadow: isBeaten ? '0 0 0 1px var(--mantine-color-green-5)' : undefined,
                transition: 'opacity 150ms ease, box-shadow 150ms ease',
              }}
            >
              <MoveCard move={move} delay={i * 70} onClick={() => onPick(move.id)} />
            </Box>
          );
        })}
      </Group>
    </>
  )
}