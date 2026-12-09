export const Colors = {
  bg: '#030b1c',
  navy950: '#04102a',
  navy900: '#051532',
  navy800: '#061b3d',
  navy700: '#0b2e60',
  navy600: '#133d7c',
  cobaltLight: '#105292',
  cobaltEdge: '#78bdf3',
  navBorder: 'rgba(112, 188, 255, 0.45)',
  cardBorder: 'rgba(120, 189, 243, 0.28)',

  gold: '#bd9143',
  gold400: '#d0a459',
  gold300: '#e3c07a',
  gold200: '#f0d9a4',
  brandGold: '#ffc83d',
  goldInk: '#2a1d05',

  ivory: '#f6f2e6',
  ivory80: 'rgba(246, 242, 230, 0.8)',
  ivory60: 'rgba(246, 242, 230, 0.6)',
  ivory40: 'rgba(246, 242, 230, 0.4)',
  ivory15: 'rgba(246, 242, 230, 0.15)',
  ivory08: 'rgba(246, 242, 230, 0.08)',

  azure: '#4c8dff',
  azureDim: '#2f6fd8',

  success: '#2fa36b',
  warn: '#e0893f',
  danger: '#d15b5b',
} as const;

export const Gradients = {
  cobaltPanel: ['#105292', '#0b2e60', '#061b3d', '#051532'] as const,
  goldButton: ['#f0d9a4', '#e3c07a', '#bd9143'] as const,
  navyBg: ['#061b3d', '#04102a', '#030b1c'] as const,
};

export const Radii = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
} as const;

export const Spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;
