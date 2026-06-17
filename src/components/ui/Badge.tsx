import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './Badge.styles';

type BadgeProps = {
  label: string;
  tone?: 'light' | 'dark' | 'accent';
};

export function Badge({ label, tone = 'light' }: BadgeProps) {
  const { colors } = useAppTheme();
  const backgroundColor = tone === 'dark' ? colors.primary : tone === 'accent' ? colors.accent : colors.surface;
  const color = tone === 'dark' ? colors.surface : colors.ink;

  return (
    <View style={[styles.container, { backgroundColor }]}> 
      <AppText variant="caption" weight="700" style={{ color }}>
        {label}
      </AppText>
    </View>
  );
}
