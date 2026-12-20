/**
 * Official Figma color tokens for Deep Vision AI.
 * Extracted from the supplied 44-screen Figma design reference.
 */
export interface ColorPalette {
  background: {
    gradientTop: string;
    gradientMid: string;
    gradientBottom: string;
    primary: string;
    secondary: string;
    elevated: string;
  };
  surface: {
    primary: string;
    secondary: string;
    selected: string;
    iconBadge: string;
    iconButton: string;
    danger: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
    accent: string;
    danger: string;
  };
  border: {
    subtle: string;
    default: string;
    selected: string;
    danger: string;
  };
  accent: {
    primary: string;
    primaryBright: string;
    primarySoft: string;
    thinking: string;
    thinkingGlow: string;
    mutedOrb: string;
  };
  orb: {
    ambientGlow: string;
    tickMajor: string;
    tickMinor: string;
    outerTrack: string;
    arcStroke: string;
    arcGlow: string;
    arcDot: string;
    innerFillCenter: string;
    innerFillEdge: string;
    innerBorder: string;
    innerDotted: string;
    waveCenter: string;
    waveEdge: string;
  };
  status: {
    error: string;
    success: string;
    warning: string;
  };
  transparent: 'transparent';
}

export const colors: ColorPalette = {
  background: {
    gradientTop: '#0D1E31',
    gradientMid: '#081423',
    gradientBottom: '#040A12',
    primary: '#081423',
    secondary: '#0D1E31',
    elevated: '#112438',
  },
  surface: {
    primary: 'rgba(16, 33, 52, 0.72)',
    secondary: 'rgba(20, 41, 64, 0.60)',
    selected: 'rgba(24, 56, 82, 0.82)',
    iconBadge: 'rgba(24, 51, 74, 0.85)',
    iconButton: 'rgba(18, 36, 56, 0.78)',
    danger: 'rgba(62, 24, 38, 0.74)',
    overlay: 'rgba(4, 10, 18, 0.65)',
  },
  text: {
    primary: '#F4F8FC',
    secondary: '#93A3B8',
    muted: '#6E8096',
    inverse: '#061320',
    accent: '#74E2FA',
    danger: '#EE8B9B',
  },
  border: {
    subtle: 'rgba(136, 174, 212, 0.16)',
    default: 'rgba(148, 184, 220, 0.24)',
    selected: 'rgba(124, 230, 253, 0.56)',
    danger: 'rgba(220, 102, 124, 0.30)',
  },
  accent: {
    primary: '#7EE8FC',
    primaryBright: '#96F2FF',
    primarySoft: 'rgba(126, 232, 252, 0.18)',
    thinking: '#B4A9FA',
    thinkingGlow: 'rgba(130, 108, 240, 0.32)',
    mutedOrb: '#8FA0B3',
  },
  orb: {
    ambientGlow: '#17547A',
    tickMajor: 'rgba(126, 230, 252, 0.48)',
    tickMinor: 'rgba(126, 230, 252, 0.18)',
    outerTrack: 'rgba(62, 132, 206, 0.44)',
    arcStroke: '#7EEBFF',
    arcGlow: 'rgba(118, 232, 255, 0.26)',
    arcDot: '#9DF4FF',
    innerFillCenter: 'rgba(19, 50, 78, 0.62)',
    innerFillEdge: 'rgba(10, 26, 45, 0.44)',
    innerBorder: 'rgba(106, 198, 236, 0.38)',
    innerDotted: 'rgba(82, 166, 214, 0.38)',
    waveCenter: '#84EEFF',
    waveEdge: '#4BA4C4',
  },
  status: {
    error: '#EE8B9B',
    success: '#4ADE80',
    warning: '#FACC15',
  },
  transparent: 'transparent',
};
