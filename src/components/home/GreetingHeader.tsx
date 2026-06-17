import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AvatarIllustration, BellIcon, ChevronDownIcon, UKFlagIcon } from './SmartLearnSvgs';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useMemo } from 'react';
import { Colors, spacing, Spacing, Typography } from '@/theme';

export function GreetingHeader() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, spacing, typography),
    [colors, spacing, typography, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <View style={styles.profileRow}>
        <AvatarIllustration size={48} accessibilityLabel="Student avatar" />
        <View style={styles.greetingTextWrap}>
          <Text style={styles.helloText}>Hello Max 👋</Text>
          <Text style={styles.morningText}>Good Morning</Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Change language. Current language English"
          style={({ pressed }) => [styles.languageButton, pressed && styles.pressed]}
        >
          <UKFlagIcon size={28} />
          <Text style={styles.languageText}>English</Text>
          <ChevronDownIcon size={16} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open notifications"
          style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}
        >
          <BellIcon size={34} />
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, spacing: Spacing, typography: Typography) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    profileRow: {
      alignItems: 'center',
      flexDirection: 'row',
      flexShrink: 1,
    },
    greetingTextWrap: {
      marginLeft: 12,
    },
    helloText: {
      color: colors.slate,
      fontSize: 16,
      fontWeight: '500',
      letterSpacing: -0.4,
      lineHeight: 21,
    },
    morningText: {
      color: colors.ink,
      fontSize: 19,
      fontWeight: '700',
      letterSpacing: -0.65,
      lineHeight: 25,
    },
    actionsRow: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 9,
    },
    languageButton: {
      alignItems: 'center',
      backgroundColor: colors.softWhite,
      borderRadius: spacing.huge,
      flexDirection: 'row',
      gap: 8,
      height: 43,
      paddingLeft: 13,
      paddingRight: 13,
    },
    languageText: {
      color: colors.ink,
      fontSize: 15,
      fontWeight: '700',
      letterSpacing: -0.2,
    },
    bellButton: {
      alignItems: 'center',
      backgroundColor: colors.softWhite,
      borderRadius: spacing.huge,
      height: 52,
      justifyContent: 'center',
      width: 52,
    },
    pressed: {
      opacity: 0.78,
      transform: [{ scale: 0.98 }],
    },
  });
