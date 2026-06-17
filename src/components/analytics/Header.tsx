import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BellIcon } from './SmartLearnSvgs';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { spacing, Spacing } from '@/theme/spacing';

export function Header() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography, spacing),
    [colors, typography, spacing, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Analytics</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Notifications"
        style={styles.bellButton}
      >
        <BellIcon size={30} />
        <View style={styles.dot} />
      </Pressable>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography, spacing: Spacing) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 18,
    },
    title: {
      color: colors.ink,
      fontSize: 31,
      fontWeight: '700',
      letterSpacing: -1.2,
    },
    bellButton: {
      alignItems: 'center',
      backgroundColor: '#F2F2F2',
      borderRadius: 100,
      height: 64,
      justifyContent: 'center',
      width: 64,
    },
    dot: {
      backgroundColor: colors.dotRed,
      borderRadius: 5,
      height: 10,
      position: 'absolute',
      right: 18,
      top: 18,
      width: 10,
    },
  });
