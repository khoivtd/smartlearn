import React from 'react';
import { Pressable, PressableProps } from 'react-native';
import { AppText } from './AppText';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './IconButton.styles';

type IconButtonProps = PressableProps & {
  label: string;
};

export function IconButton({ label, style, ...props }: IconButtonProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
        style
      ]}
    >
      <AppText weight="700">{label}</AppText>
    </Pressable>
  );
}
