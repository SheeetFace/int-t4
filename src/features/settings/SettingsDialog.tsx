import { Button, Group, Modal, Stack } from '@mantine/core';
import { MoveCountStepper } from '../game/components/MoveCountStepper/MoveCountStepper';
import { MovesDraftList } from '../game/components/MovesDraftList/MovesDraftList';
import { useMovesDraft } from '../game/hooks/useMovesDraft';

type SettingsDialogProps = {
  opened: boolean;
  onClose: () => void;
};

export function SettingsDialog({ opened, onClose }: SettingsDialogProps) {
  const { draft, addMoves, removeMoves, reset, apply, reorder } = useMovesDraft(opened);

  function handleApply() {
    apply();
    onClose();
  }

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Settings"
      centered
      size="lg"
      overlayProps={{ backgroundOpacity: 0.6, blur: 4 }}
    >
      <Stack gap="lg">
        <MoveCountStepper count={draft.length} onAdd={addMoves} onRemove={removeMoves} />
        <MovesDraftList moves={draft} onReorder={reorder} />
        <Group justify="flex-end">
          <Button variant="default" onClick={reset}>
            Reset
          </Button>
          <Button variant="default" onClick={onClose}>
            Close
          </Button>
          <Button variant="gradient" gradient={{ from: 'violet', to: 'cyan' }} onClick={handleApply}>
            Apply
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}