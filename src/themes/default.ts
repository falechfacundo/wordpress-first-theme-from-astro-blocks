export interface Theme {
  name: string;
  colors: {
    bg: {
      primary: string;
      secondary: string;
      surface: string;
      border: string;
    };
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    accent: {
      base: string;
      hover: string;
      muted: string;
      '2': string;
      '2-muted': string;
    };
    glow: {
      accent: string;
      'accent-2': string;
      'accent-3': string;
    };
    success: string;
  };
  fonts: {
    display: string;
    body: string;
    mono: string;
  };
  radius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export const defaultTheme: Theme = {
  name: 'Costa Frutal',
  colors: {
    bg: {
      primary: '#FAF7F0',
      secondary: '#F1EADB',
      surface: '#FFFFFF',
      border: '#E7DFC9',
    },
    text: {
      primary: '#1B2A1F',
      secondary: '#566553',
      muted: '#8A9388',
    },
    accent: {
      base: '#84CC16',
      hover: '#65A30D',
      muted: 'rgba(132, 204, 22, 0.12)',
      '2': '#F97316',
      '2-muted': 'rgba(249, 115, 22, 0.10)',
    },
    glow: {
      accent: 'rgba(132, 204, 22, 0.35)',
      'accent-2': 'rgba(249, 115, 22, 0.18)',
      'accent-3': 'rgba(250, 204, 21, 0.10)',
    },
    success: '#16A34A',
  },
  fonts: {
    display: "'Montserrat', sans-serif",
    body: "'Montserrat', sans-serif",
    mono: "'Montserrat', sans-serif",
  },
  radius: {
    sm: '10px',
    md: '14px',
    lg: '20px',
    xl: '28px',
  },
};
