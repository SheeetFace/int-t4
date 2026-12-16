import { createRoot } from 'react-dom/client';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import './styles/global.css';
import App from './App';

const theme = createTheme({cursorType: 'pointer'});

createRoot(document.getElementById('root')!).render(
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <App />
    </MantineProvider>
);