import React from 'react';
import { ActivityIndicator, Pressable, PressableProps, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AppText } from './AppText';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './Button.styles';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  icon?: React.ReactNode;
};

export function Button({ title, variant = 'primary', loading, icon, onPress, style, ...props }: ButtonProps) {
  const { colors } = useAppTheme();
  const isPrimary = variant === 'primary';
  const isGhost = variant === 'ghost';

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      onPress={(event) => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.(event);
      }}
      style={({ pressed }) => [
        styles.base,
        isPrimary && { backgroundColor: colors.primary },
        variant === 'secondary' && { backgroundColor: colors.accent },
        isGhost && styles.ghost,
        pressed && styles.pressed,
        style
      ]}
    >
      <View style={styles.content}>
        {loading ? <ActivityIndicator color={isPrimary ? colors.surface : colors.ink} /> : icon}
        <AppText weight="700" style={{ color: isPrimary ? colors.surface : colors.ink }}>
          {title}
        </AppText>
      </View>
    </Pressable>
  );
}
