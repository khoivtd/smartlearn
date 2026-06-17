import React, { createContext, PropsWithChildren, useMemo } from 'react';
import { StyleProp, useColorScheme } from 'react-native';
import {
  darkColors,
  lightColors,
  spacing,
  Spacing,
  typography,
  Typography,
  type Colors as Colors,
} from '@/theme';
import { useSettingsStore } from '@/store/useSettingsStore';

type ThemeContextTypes = {
  colors: Colors;
  spacing: Spacing;
  typography: Typography;
  isDark: boolean;
};

export const ThemeContext = createContext<ThemeContextTypes>({
  colors: lightColors,
  spacing: spacing,
  typography: typography,
  isDark: false,
});

export type ThemedStyle<T> = (theme: ThemeContextTypes) => T;
export type ThemedStyleArray<T> = (
  | ThemedStyle<T>
  | StyleProp<T>
  | (StyleProp<T> | ThemedStyle<T>)[]
)[];

export function ThemeProvider({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme();
  const themeMode = useSettingsStore((state) => state.themeMode);
  const isDark = themeMode === 'dark' || (themeMode === 'system' && colorScheme === 'dark');

  const value = useMemo(
    () => ({ colors: isDark ? darkColors : lightColors, isDark, spacing, typography }),
    [isDark],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
