import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Typography } from '@/theme';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type AuthButtonsProps = {
  scale: number;
  onSignUp?: () => void;
  onLogIn?: () => void;
  bottomInset?: number;
};

export function AuthButtons({ scale, onSignUp, onLogIn, bottomInset = 0 }: AuthButtonsProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = createStyles(responsiveScale.scale, bottomInset, colors, typography);

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign up"
        testID="smartlearn-sign-up-button"
        onPress={onSignUp}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryLabel}>Sign up</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Log in"
        testID="smartlearn-log-in-button"
        onPress={onLogIn}
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.secondaryLabel}>Log in</Text>
      </Pressable>
    </View>
  );
}

const createStyles = (scale: number, bottomInset: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      left: Math.round(34 * scale),
      right: Math.round(34 * scale),
      bottom: Math.max(Math.round(13 * scale), bottomInset + Math.round(3 * scale)),
      gap: Math.round(8 * scale),
    },
    primaryButton: {
      height: Math.round(55 * scale),
      borderRadius: Math.round(30 * scale),
      backgroundColor: colors.navy,
      alignItems: 'center',
      justifyContent: 'center',
    },
    secondaryButton: {
      height: Math.round(55 * scale),
      borderRadius: Math.round(30 * scale),
      borderWidth: Math.round(1.4 * scale),
      borderColor: colors.navy,
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryLabel: {
      color: colors.white,
      fontFamily: typography.fontFamily.bold,
      fontSize: Math.round(16 * scale),
      letterSpacing: -0.45,
    },
    secondaryLabel: {
      color: colors.navy,
      fontFamily: typography.fontFamily.bold,
      fontSize: Math.round(16 * scale),
      letterSpacing: -0.45,
    },
    pressed: {
      opacity: 0.84,
      transform: [{ scale: 0.985 }],
    },
  });
