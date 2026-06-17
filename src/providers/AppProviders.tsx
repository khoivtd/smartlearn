import React, { PropsWithChildren, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SystemUI from 'expo-system-ui';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { lightColors } from '@/theme';
import { styles } from './styles';

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(lightColors.background);
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <ThemeProvider>
        <QueryProvider>{children}</QueryProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
