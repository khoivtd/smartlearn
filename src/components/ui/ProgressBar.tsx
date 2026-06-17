import React from 'react';
import { View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './ProgressBar.styles';

type ProgressBarProps = {
  value: number;
  height?: number;
};

export function ProgressBar({ value, height = 8 }: ProgressBarProps) {
  const { colors } = useAppTheme();
  const clamped = Math.max(0, Math.min(1, value));

  return (
    <View style={[styles.track, { height, backgroundColor: colors.surfaceMuted }]}> 
      <View style={[styles.fill, { width: `${clamped * 100}%`, backgroundColor: colors.primary }]} />
    </View>
  );
}
