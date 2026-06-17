import React, { PropsWithChildren } from 'react';
import { View, ViewProps } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './Card.styles';

type CardProps = PropsWithChildren<ViewProps> & {
  elevated?: boolean;
  tone?: string;
};

export function Card({ elevated = true, tone, style, children, ...props }: CardProps) {
  const { colors } = useAppTheme();

  return (
    <View
      {...props}
      style={[styles.card, { backgroundColor: tone ?? colors.surface }, elevated && styles.elevated, style]}
    >
      {children}
    </View>
  );
}
