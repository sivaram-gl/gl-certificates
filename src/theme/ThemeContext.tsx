import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { buildTheme } from './index';
import { getColors, type Mode, type ColorTokens } from './colors';

interface Ctx {
  mode: Mode;
  toggleMode: () => void;
  tokens: ColorTokens;
}

const ThemeCtx = createContext<Ctx | null>(null);

export const ThemeModeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<Mode>('light');
  const value = useMemo<Ctx>(
    () => ({ mode, toggleMode: () => setMode((m) => (m === 'light' ? 'dark' : 'light')), tokens: getColors(mode) }),
    [mode],
  );
  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ThemeCtx.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeCtx.Provider>
  );
};

export const useThemeMode = () => {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useThemeMode must be used inside ThemeModeProvider');
  return ctx;
};
