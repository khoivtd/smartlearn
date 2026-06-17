export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extraBold: 'Inter_800ExtraBold',
} as const;

export const fontSize = {
  caption: 11,
  small: 12,
  body: 14,
  bodyLarge: 16,
  title: 20,
  titleLarge: 24,
  display: 34,
} as const;

export const lineHeight = {
  caption: 14,
  small: 16,
  body: 20,
  bodyLarge: 22,
  title: 26,
  titleLarge: 30,
  display: 40,
} as const;

export const typography = {
  fontFamily,
  fontSize,
  lineHeight,
};

export type Typography = typeof typography;
