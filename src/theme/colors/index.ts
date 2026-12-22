/**
 * Official Figma color tokens for Deep Vision AI.
 * Exact vector-extracted sRGB values from the 44-page Figma design file.
 */
export interface VoiceOrbStatePalette {
  accent: string;
  ring: string;
  gradientCenter: string;
  gradientEdge: string;
}

export interface DesignTokens {
  // text
  textHeading: string;
  textPrimary: string;
  textSecondary: string;
  textOnAccent: string;
  statusBar: string;
  statusBarDetail: string;
  homeIndicator: string;

  // accent
  accent: string;

  // primary button
  primaryBg: string;
  primaryText: string;

  // secondary / outline button
  secondaryBg: string;
  secondaryBorder: string;
  secondaryText: string;

  // Google button (sign-in screen)
  googleBg: string;
  googleText: string;

  // cards, list rows, chat bubbles, composer
  cardBg: string;
  cardBorder: string;
  cardBorderAlt: string;
  codeBlockBg: string;

  // selected state
  modelSelectedBg: string;
  modelSelectedBorder: string;
  planSelectedBg: string;
  planSelectedBorder: string;

  // controls
  iconButtonBg: string;
  chipBg: string;
  voiceControlBg: string;
  iconTileBg: string;
  iconTileBgPremium: string;
  userCardBg: string;
  dictationWaveBg: string;
  dictationConverting: string;

  // destructive
  dangerText: string;
  dangerRowBg: string;
  dangerRowBorder: string;
  dangerButtonBg: string;
  dangerIconTileBg: string;
  endCallBg: string;

  // avatar
  avatarPurpleBg: string;
  avatarPurpleBorder: string;
}

export interface ColorPalette {
  tokens: DesignTokens;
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
    heading: string;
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
    idle: VoiceOrbStatePalette;
    listening: VoiceOrbStatePalette;
    thinking: VoiceOrbStatePalette;
    speaking: VoiceOrbStatePalette;
    muted: VoiceOrbStatePalette;
    ambientGlow: string;
    waveCenter: string;
    waveEdge: string;
    listeningState: string;
    thinkingState: string;
    speakingState: string;
    mutedState: string;
    mutedAmbient: string;
  };
  status: {
    error: string;
    success: string;
    warning: string;
  };
  transparent: 'transparent';
}

const TOKENS: DesignTokens = {
  // text
  textHeading: '#EFF7FF',
  textPrimary: '#F1F7FF',
  textSecondary: '#A8BED0',
  textOnAccent: '#071521',
  statusBar: '#F2F7FC',
  statusBarDetail: '#B9C6D3',
  homeIndicator: '#E6EFF9',

  // accent
  accent: '#75E8FF',

  // primary button
  primaryBg: '#75E8FF',
  primaryText: '#071521',

  // secondary / outline button
  secondaryBg: '#101F30',
  secondaryBorder: '#2B435A',
  secondaryText: '#F1F7FF',

  // Google button (sign-in screen)
  googleBg: '#F1F7FF',
  googleText: '#102335',

  // cards, list rows, chat bubbles, composer
  cardBg: '#102337',
  cardBorder: '#263D53',
  cardBorderAlt: '#28435A',
  codeBlockBg: '#092132',

  // selected state
  modelSelectedBg: '#1A394B',
  modelSelectedBorder: '#498CA6',
  planSelectedBg: '#193B4B',
  planSelectedBorder: '#54A2BA',

  // controls
  iconButtonBg: '#15293C',
  chipBg: '#162C42',
  voiceControlBg: '#172C41',
  iconTileBg: '#163549',
  iconTileBgPremium: '#17364C',
  userCardBg: '#113044',
  dictationWaveBg: '#102C43',
  dictationConverting: '#A8AFFF',

  // destructive
  dangerText: '#FFB3BD',
  dangerRowBg: '#2B1D2B',
  dangerRowBorder: '#583846',
  dangerButtonBg: '#32202D',
  dangerIconTileBg: '#3D2635',
  endCallBg: '#3A2635',

  // avatar (Settings signed-in badge)
  avatarPurpleBg: '#3B1D5A',
  avatarPurpleBorder: '#B4A9FA',
};

export const colors: ColorPalette = {
  tokens: TOKENS,
  background: {
    gradientTop: '#102A42',
    gradientMid: '#0A1727',
    gradientBottom: '#070F1D',
    primary: '#0A1727',
    secondary: '#102A42',
    elevated: TOKENS.cardBg,
  },
  surface: {
    primary: TOKENS.cardBg,
    secondary: TOKENS.secondaryBg,
    selected: TOKENS.modelSelectedBg,
    iconBadge: TOKENS.iconTileBg,
    iconButton: TOKENS.iconButtonBg,
    danger: TOKENS.dangerRowBg,
    overlay: '#070F1D',
  },
  text: {
    heading: TOKENS.textHeading,
    primary: TOKENS.textPrimary,
    secondary: TOKENS.textSecondary,
    muted: TOKENS.textSecondary,
    inverse: TOKENS.textOnAccent,
    accent: TOKENS.accent,
    danger: TOKENS.dangerText,
  },
  border: {
    subtle: TOKENS.cardBorder,
    default: TOKENS.secondaryBorder,
    selected: TOKENS.modelSelectedBorder,
    danger: TOKENS.dangerRowBorder,
  },
  accent: {
    primary: TOKENS.accent,
    primaryBright: '#89F8FF',
    primarySoft: TOKENS.chipBg,
    thinking: '#C1B8FF',
    thinkingGlow: '#6460C7',
    mutedOrb: '#A0B7C9',
  },
  orb: {
    idle: {
      accent: '#67EAFF',
      ring: '#2073C8',
      gradientCenter: '#2073C8',
      gradientEdge: '#0B2440',
    },
    listening: {
      accent: '#89F8FF',
      ring: '#1B9BD3',
      gradientCenter: '#1B9BD3',
      gradientEdge: '#0F4558',
    },
    thinking: {
      accent: '#C1B8FF',
      ring: '#6460C7',
      gradientCenter: '#6460C7',
      gradientEdge: '#302857',
    },
    speaking: {
      accent: '#86F3FF',
      ring: '#547CFF',
      gradientCenter: '#547CFF',
      gradientEdge: '#142E5E',
    },
    muted: {
      accent: '#A0B7C9',
      ring: '#526D85',
      gradientCenter: '#526D85',
      gradientEdge: '#1D3344',
    },
    ambientGlow: '#2073C8',
    waveCenter: '#67EAFF',
    waveEdge: '#2073C8',
    listeningState: '#89F8FF',
    thinkingState: '#C1B8FF',
    speakingState: '#86F3FF',
    mutedState: '#A0B7C9',
    mutedAmbient: '#526D85',
  },
  status: {
    error: TOKENS.dangerText,
    success: '#75E8FF',
    warning: '#C1B8FF',
  },
  transparent: 'transparent',
};
