import { Badge, Group, Paper, ScrollArea, Stack, Text } from '@mantine/core';
import type { Move } from '../../types';

export function MovesDraftList({ moves }: { moves: Move[] }) {
  return (
    <ScrollArea.Autosize mah={300}>
      <Stack gap="xs">
        {moves.map((move, index) => (
          <Paper key={move.id} withBorder radius="md" p="xs">
            <Group gap="xs" wrap="nowrap">
              <Badge variant="default" miw={28} px="xs" style={{ flexShrink: 0 }}>
                {index + 1}
              </Badge>
              <Text span size="lg">
                {move.emoji}
              </Text>
              <Text size="sm" fw={500} truncate>
                {move.title}
              </Text>
            </Group>
          </Paper>
        ))}
      </Stack>
    </ScrollArea.Autosize>
  );
}