import { useDisclosure } from '@mantine/hooks';
import { Header } from './components/Header';
import { SettingsDialog } from './features/settings/SettingsDialog';

export default function App() {
  const [settingsOpened, { open: openSettings, close: closeSettings }] = useDisclosure(false);

  return (
    <>
      <Header onOpenSettings={openSettings} />
      <SettingsDialog opened={settingsOpened} onClose={closeSettings} />
    </>
  );
}