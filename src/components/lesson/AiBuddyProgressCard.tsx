import { StyleSheet, Text, View } from 'react-native';

import { BotIcon, ProgressRing } from './SmartLearnSvgs';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Colors, spacing, Typography } from '@/theme';

export function AiBuddyProgressCard() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <View style={styles.blurOverlay} />
      <View style={styles.leftRow}>
        <BotIcon size={46} />
        <View>
          <Text style={styles.eyebrow}>Your A.i buddy</Text>
          <Text style={styles.title}>You’re learning great today!</Text>
        </View>
      </View>

      <View style={styles.progressWrap}>
        <ProgressRing size={68} progress={12} />
        <Text style={styles.progressText}>12%</Text>
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      backgroundColor: 'rgba(255,255,255,0.46)',
      borderRadius: spacing.xxl,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 16,
      overflow: 'hidden',
      paddingHorizontal: 16,
      paddingVertical: 18,
    },
    blurOverlay: {
      backgroundColor: 'rgba(255,255,255,0.24)',
      height: '100%',
      left: '37%',
      position: 'absolute',
      top: 0,
      width: 88,
    },
    leftRow: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 12,
      paddingRight: 8,
    },
    eyebrow: {
      color: '#7B7F73',
      fontSize: 18,
      fontWeight: '400',
    },
    title: {
      color: colors.ink,
      fontSize: 19,
      fontWeight: '500',
      lineHeight: 27,
      marginTop: 2,
    },
    progressWrap: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 84,
    },
    progressText: {
      color: colors.ink,
      fontSize: 16,
      fontWeight: '600',
      position: 'absolute',
    },
  });
