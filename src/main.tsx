import { StrictMode } from 'react';

import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { createRoot } from 'react-dom/client';

import Home from './App';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  </StrictMode>,
);
