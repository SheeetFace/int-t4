import { Modal, Text } from '@mantine/core';

type SettingsDialogProps = {
  opened: boolean;
  onClose: () => void;
};

export function SettingsDialog({ opened, onClose }: SettingsDialogProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Settings"
      centered
      size="lg"
      overlayProps={{ backgroundOpacity: 0.6, blur: 4 }}
    >
      <Text size="sm" c="dimmed">123</Text>
    </Modal>
  );
}