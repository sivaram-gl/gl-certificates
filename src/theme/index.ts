import { createTheme, type Theme } from '@mui/material/styles';
import { getColors, type Mode } from './colors';

// Olympus spacing — non-linear, indexed.
// theme.spacing(3) === '16px'
const spacingScale = [0, 4, 8, 16, 24, 32, 40, 48, 64, 96, 128];

const FONT = '"Inter", -apple-system, "Segoe UI", Roboto, sans-serif';

export const buildTheme = (mode: Mode): Theme => {
  const c = getColors(mode);

  const theme = createTheme({
    palette: {
      mode,
      text: { primary: c.text.primary, secondary: c.text.secondary, disabled: c.text.disabled },
      primary: { main: c.primary.main, dark: c.primary.dark, light: c.primary.light, contrastText: c.primary.contrast },
      secondary: { main: c.secondary.main, dark: c.secondary.dark, light: c.secondary.light, contrastText: c.secondary.contrast },
      error: { main: c.error.main, dark: c.error.dark, light: c.error.light, contrastText: c.error.contrast },
      warning: { main: c.warning.main, dark: c.warning.dark, light: c.warning.light, contrastText: c.warning.contrast },
      info: { main: c.info.main, dark: c.info.dark, light: c.info.light, contrastText: c.info.contrast },
      success: { main: c.success.main, dark: c.success.dark, light: c.success.light, contrastText: c.success.contrast },
      action: {
        active: c.action.active,
        hover: c.action.hover,
        selected: c.action.selected,
        disabled: c.action.disabled,
        disabledBackground: c.action['disabled-background'],
        focus: c.action.focus,
        hoverOpacity: mode === 'light' ? 0.04 : 0.08,
        selectedOpacity: mode === 'light' ? 0.08 : 0.16,
      },
      background: { default: c.background.default, paper: c.background['paper-elevation-0'] },
      divider: c.other.divider,
    },
    spacing: (factor: number) =>
      `${spacingScale[factor as number] ?? (factor as number) * 8}px`,
    shape: { borderRadius: 4 },
    typography: {
      fontFamily: FONT,
      h1: { fontSize: 32, fontWeight: 600, lineHeight: 1.125, letterSpacing: '-0.4px' },
      h2: { fontSize: 28, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.4px' },
      h3: { fontSize: 24, fontWeight: 600, lineHeight: 1.167, letterSpacing: '-0.4px' },
      h4: { fontSize: 20, fontWeight: 600, lineHeight: 1.235, letterSpacing: '-0.4px' },
      h5: { fontSize: 18, fontWeight: 600, lineHeight: 1.334, letterSpacing: '-0.4px' },
      subtitle1: { fontSize: 16, fontWeight: 500, lineHeight: 1.75, letterSpacing: '-0.4px' },
      subtitle2: { fontSize: 14, fontWeight: 500, lineHeight: 1.57, letterSpacing: '-0.4px' },
      body1: { fontSize: 16, fontWeight: 400, lineHeight: 1.5 },
      body2: { fontSize: 14, fontWeight: 400, lineHeight: 1.43 },
      caption: { fontSize: 12, fontWeight: 400, lineHeight: 1.66, letterSpacing: '0.4px' },
      overline: {
        fontSize: 10,
        fontWeight: 600,
        lineHeight: 1.66,
        letterSpacing: '1.25px',
        textTransform: 'uppercase',
      },
      button: {
        fontSize: 14,
        fontWeight: 500,
        lineHeight: '24px',
        letterSpacing: '0.4px',
        textTransform: 'uppercase',
      },
    },
  });

  // Mobile overrides — letter spacing relaxes to 0 for subtitles/body
  const dn = theme.breakpoints.down('md');
  Object.assign(theme.typography.h1, { [dn]: { fontSize: 26, lineHeight: '32px' } });
  Object.assign(theme.typography.h2, { [dn]: { fontSize: 24, lineHeight: '28px', letterSpacing: '-0.5px' } });
  Object.assign(theme.typography.h3, { [dn]: { fontSize: 22, lineHeight: '26px' } });
  Object.assign(theme.typography.h4, { [dn]: { fontSize: 20, lineHeight: '24px' } });
  Object.assign(theme.typography.h5, { [dn]: { fontSize: 18, lineHeight: '22px' } });
  Object.assign(theme.typography.subtitle1, { [dn]: { fontSize: 16, lineHeight: '24px', letterSpacing: 0 } });
  Object.assign(theme.typography.subtitle2, { [dn]: { fontSize: 14, lineHeight: '20px', letterSpacing: 0 } });
  Object.assign(theme.typography.body1, { [dn]: { fontSize: 14, lineHeight: '20px' } });
  Object.assign(theme.typography.body2, { [dn]: { fontSize: 12, lineHeight: '16px' } });

  theme.components = {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: c.background.default, color: c.text.primary },
      },
    },
    // Flat system: cards/papers default to outlined (no shadow).
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { fontWeight: mode === 'dark' ? 600 : 500 },
        sizeLarge: { fontSize: 16, lineHeight: '24px', letterSpacing: '0.46px' },
        sizeSmall: { fontSize: 12, lineHeight: '16px', letterSpacing: '0.46px' },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: c.other.snackbar,
          fontFamily: FONT,
          fontSize: 10,
          fontWeight: 500,
          lineHeight: 1.6,
          padding: '6px 10px',
        },
        arrow: { color: c.other.snackbar },
      },
    },
  };

  return theme;
};
