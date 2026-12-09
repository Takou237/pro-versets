import { Platform } from 'react-native';

export const Colors = {
  bg: '#030b1c',
  navy950: '#04102a',
  navy900: '#051532',
  navy800: '#061b3d',
  navy700: '#0b2e60',
  navy600: '#133d7c',
  cobaltLight: '#105292',
  cobaltEdge: '#70bcff',
  cobaltStroke: '#4f81ae',
  navBorder: '#70bcff',
  cardBorder: 'rgba(111, 173, 217, 0.42)',
  goldBorder: 'rgba(255, 224, 130, 0.55)',

  gold: '#bd9143',
  gold400: '#d0a459',
  gold300: '#e3c07a',
  gold200: '#f0d9a4',
  brandGold: '#ffc83d',
  goldInk: '#111d34',

  ivory: '#f6f2e6',
  ivory80: 'rgba(246, 242, 230, 0.82)',
  ivory60: 'rgba(246, 242, 230, 0.62)',
  ivory40: 'rgba(246, 242, 230, 0.42)',
  ivory15: 'rgba(246, 242, 230, 0.15)',
  ivory08: 'rgba(246, 242, 230, 0.08)',

  azure: '#4c8dff',
  azureDim: '#2f6fd8',

  // Tuiles statistiques (.aim)
  tileBlueBg: 'rgba(28, 56, 105, 0.82)',
  tileBlueBorder: '#4c75b8',
  tileTealBg: 'rgba(25, 60, 85, 0.82)',
  tileTealBorder: '#3a7a8c',
  tileAmberBg: 'rgba(52, 59, 85, 0.82)',
  tileAmberBorder: '#8b6d4b',
  tileIndigoBg: 'rgba(40, 47, 96, 0.82)',
  tileIndigoBorder: '#5c65b8',

  success: '#2fa36b',
  warn: '#e0893f',
  danger: '#d15b5b',
} as const;

export const Gradients = {
  cobaltPanel: ['rgba(16, 82, 146, 0.72)', 'rgba(11, 46, 96, 0.85)', 'rgba(6, 27, 61, 0.92)', 'rgba(5, 21, 50, 0.96)'] as const,
  actionRow: ['rgba(16, 82, 146, 0.65)', 'rgba(11, 46, 96, 0.82)', 'rgba(6, 27, 61, 0.92)'] as const,
  goldButton: ['#fff8cf', '#ffe568', '#ffc231', '#e9900d', '#ffeb87'] as const,
  goldTab: ['#fff6bf', '#ffd95e', '#f4a91c'] as const,
  navyBg: ['#061b3d', '#04102a', '#030b1c'] as const,
  mainOverlay: ['rgba(6, 29, 72, 0.88)', 'rgba(7, 27, 59, 0.90)', 'rgba(8, 29, 69, 0.93)', 'rgba(8, 33, 73, 0.76)'] as const,
  iconBtn: ['#16558b', '#082b50'] as const,
};

export const Fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  sans: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
};

export const Radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;
