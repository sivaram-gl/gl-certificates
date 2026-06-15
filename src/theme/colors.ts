// Olympus Design System color tokens.
// Token paths and hex values match the design-system.md source of truth.

export type Mode = 'light' | 'dark';

const ink = (a: number) => `rgba(33,33,33,${a})`;
const white = (a: number) => `rgba(255,255,255,${a})`;

export const getColors = (mode: Mode) => {
  const isLight = mode === 'light';

  return {
    text: {
      primary: isLight ? ink(0.92) : '#FFFFFF',
      secondary: isLight ? ink(0.72) : white(0.7),
      disabled: isLight ? ink(0.24) : white(0.5),
      'primary-shades-4-p': isLight ? ink(0.04) : white(0.04),
      'primary-shades-12-p': isLight ? ink(0.12) : white(0.12),
      'primary-shades-30-p': isLight ? ink(0.3) : white(0.3),
      'secondary-shades-4-p': isLight ? ink(0.04) : white(0.04),
      'secondary-shades-18-p': isLight ? ink(0.18) : white(0.18),
    },

    primary: isLight
      ? {
          main: '#196AE5',
          dark: '#0F4089',
          light: '#4788EA',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(25,106,229,0.04)',
          'shades-select': 'rgba(25,106,229,0.08)',
          'shades-12-p': 'rgba(25,106,229,0.12)',
          'shades-30-p': 'rgba(25,106,229,0.30)',
          'shades-50-p': 'rgba(25,106,229,0.50)',
        }
      : {
          main: '#66BBFF',
          dark: '#3A9AE8',
          light: '#E8F0FC',
          contrast: 'rgba(0,0,0,0.87)',
          'shades-hover': 'rgba(140,181,242,0.08)',
          'shades-select': 'rgba(140,181,242,0.16)',
          'shades-12-p': 'rgba(140,181,242,0.12)',
          'shades-30-p': 'rgba(140,181,242,0.30)',
          'shades-50-p': 'rgba(140,181,242,0.50)',
        },

    secondary: isLight
      ? {
          main: '#FF9800',
          dark: '#EF6C00',
          light: '#FFB74D',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(255,152,0,0.04)',
          'shades-select': 'rgba(255,152,0,0.08)',
          'shades-12-p': 'rgba(255,152,0,0.12)',
          'shades-30-p': 'rgba(255,152,0,0.30)',
          'shades-50-p': 'rgba(255,152,0,0.50)',
        }
      : {
          main: '#FFCC80',
          dark: '#CA9B52',
          light: '#FFFFB0',
          contrast: 'rgba(0,0,0,0.87)',
          'shades-hover': 'rgba(255,204,128,0.08)',
          'shades-select': 'rgba(255,204,128,0.16)',
          'shades-12-p': 'rgba(255,204,128,0.12)',
          'shades-30-p': 'rgba(255,204,128,0.30)',
          'shades-50-p': 'rgba(255,204,128,0.50)',
        },

    error: isLight
      ? {
          main: '#FF3333',
          dark: '#D10B25',
          light: '#F9494F',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(255,51,51,0.04)',
          'shades-select': 'rgba(255,51,51,0.08)',
          'shades-12-p': 'rgba(255,51,51,0.12)',
          'shades-30-p': 'rgba(255,51,51,0.30)',
          'shades-50-p': 'rgba(255,51,51,0.50)',
          'shades-160-p': '#7A2828',
          'shades-190-p': '#FFEBEB',
        }
      : {
          main: '#F44336',
          dark: '#D32F2F',
          light: '#E57373',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(244,67,54,0.08)',
          'shades-select': 'rgba(244,67,54,0.16)',
          'shades-12-p': 'rgba(244,67,54,0.12)',
          'shades-30-p': 'rgba(244,67,54,0.30)',
          'shades-50-p': 'rgba(244,67,54,0.50)',
          'shades-160-p': '#FBB4AF',
          'shades-190-p': '#180705',
        },

    warning: isLight
      ? {
          main: '#FFBF00',
          dark: '#FF6D00',
          light: '#FFD44D',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(255,191,0,0.04)',
          'shades-select': 'rgba(255,191,0,0.08)',
          'shades-12-p': 'rgba(255,191,0,0.12)',
          'shades-30-p': 'rgba(255,191,0,0.30)',
          'shades-50-p': 'rgba(255,191,0,0.50)',
          'shades-160-p': '#7A6014',
          'shades-190-p': '#FFF9E5',
        }
      : {
          main: '#FFA726',
          dark: '#F57C00',
          light: '#FFB74D',
          contrast: 'rgba(0,0,0,0.87)',
          'shades-hover': 'rgba(255,167,38,0.08)',
          'shades-select': 'rgba(255,167,38,0.16)',
          'shades-12-p': 'rgba(255,167,38,0.12)',
          'shades-30-p': 'rgba(255,167,38,0.30)',
          'shades-50-p': 'rgba(255,167,38,0.50)',
          'shades-160-p': '#FFDCA8',
          'shades-190-p': '#1A1104',
        },

    info: isLight
      ? {
          main: '#196AE5',
          dark: '#0F4089',
          light: '#4788EA',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(25,106,229,0.04)',
          'shades-select': 'rgba(25,106,229,0.08)',
          'shades-12-p': 'rgba(25,106,229,0.12)',
          'shades-30-p': 'rgba(25,106,229,0.30)',
          'shades-50-p': 'rgba(25,106,229,0.50)',
          'shades-160-p': '#1E3E6F',
          'shades-190-p': '#E8F0FC',
        }
      : {
          main: '#29B6F6',
          dark: '#0288D1',
          light: '#4FC3F7',
          contrast: 'rgba(0,0,0,0.87)',
          'shades-hover': 'rgba(41,182,246,0.08)',
          'shades-select': 'rgba(41,182,246,0.16)',
          'shades-12-p': 'rgba(41,182,246,0.12)',
          'shades-30-p': 'rgba(41,182,246,0.30)',
          'shades-50-p': 'rgba(41,182,246,0.50)',
          'shades-160-p': '#9ACFED',
          'shades-190-p': '#000E15',
        },

    success: isLight
      ? {
          main: '#22BB34',
          dark: '#00880F',
          light: '#74D176',
          contrast: '#FFFFFF',
          'shades-hover': 'rgba(34,187,52,0.04)',
          'shades-select': 'rgba(34,187,52,0.08)',
          'shades-12-p': 'rgba(34,187,52,0.12)',
          'shades-30-p': 'rgba(34,187,52,0.30)',
          'shades-50-p': 'rgba(34,187,52,0.50)',
          'shades-160-p': '#215F29',
          'shades-190-p': '#E9F8EB',
        }
      : {
          main: '#66BB6A',
          dark: '#388E3C',
          light: '#81C784',
          contrast: 'rgba(0,0,0,0.87)',
          'shades-hover': 'rgba(102,187,106,0.08)',
          'shades-select': 'rgba(102,187,106,0.16)',
          'shades-12-p': 'rgba(102,187,106,0.12)',
          'shades-30-p': 'rgba(102,187,106,0.30)',
          'shades-50-p': 'rgba(102,187,106,0.50)',
          'shades-160-p': '#C2E4C3',
          'shades-190-p': '#0A130B',
        },

    action: {
      active: isLight ? ink(0.64) : white(0.64),
      hover: isLight ? ink(0.04) : white(0.08),
      selected: isLight ? ink(0.08) : white(0.16),
      disabled: isLight ? ink(0.26) : white(0.3),
      'disabled-background': isLight ? ink(0.12) : white(0.12),
      focus: isLight ? ink(0.12) : white(0.12),
    },

    background: {
      default: isLight ? '#FAFAFA' : '#121212',
      'paper-elevation-0': isLight ? '#FFFFFF' : '#121212',
      'paper-elevation-2': isLight ? '#FFFFFF' : '#1B1B1B',
      'paper-elevation-8': isLight ? '#FFFFFF' : '#252525',
      'paper-elevation-16': isLight ? '#FFFFFF' : '#383838',
      'paper-elevation-24': isLight ? '#FFFFFF' : '#4B4B4B',
    },

    other: {
      divider: isLight ? ink(0.06) : white(0.12),
      'outlined-border-23-p': isLight ? ink(0.23) : white(0.23),
      'filled-input-background': isLight ? ink(0.06) : white(0.09),
      'standard-input-line': isLight ? ink(0.42) : white(0.42),
      'backdrop-overlay': 'rgba(33,33,33,0.5)',
      snackbar: isLight ? '#212121' : '#323232',
      'rating-active': '#FFB400',
    },

    basic: { white: '#FFFFFF', black: '#000000' },
  };
};

export type ColorTokens = ReturnType<typeof getColors>;
