import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { BookIcon, ClockIcon, PlayTriangleIcon } from './SmartLearnSvgs';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Spacing, spacing } from '@/theme/spacing';
import { useMemo } from 'react';
import { Colors, Typography } from '@/theme';

export function TodaysPickCard() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, spacing, typography),
    [colors, spacing, typography, responsiveScale.scale],
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Today’s pick: Shapes, 12 lessons, 10 minutes, 20 percent complete"
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.copyArea}>
        <Text style={styles.title}>Today’s pick: Shapes</Text>
        <View style={styles.metaRow}>
          <BookIcon size={19} />
          <Text style={styles.metaText}>12 lessons</Text>
          <Text style={styles.dot}>•</Text>
          <ClockIcon size={19} />
          <Text style={styles.metaText}>10 min</Text>
        </View>
      </View>

      <View style={styles.progressRow}>
        <Text style={styles.progressValue}>20%</Text>
        <Text style={styles.progressLabel}> complete</Text>
        <View style={styles.playWrap}>
          <Svg width={62} height={62} viewBox="0 0 62 62" fill="none">
            <Circle cx="31" cy="31" r="27" stroke="#EFF3F8" strokeWidth="5" />
            <Circle
              cx="31"
              cy="31"
              r="27"
              stroke="#050506"
              strokeDasharray="53 170"
              strokeLinecap="round"
              strokeWidth="5"
              transform="rotate(-82 31 31)"
            />
          </Svg>
          <PlayTriangleIcon size={25} style={styles.playIcon} />
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (scale: number, colors: Colors, spacing: Spacing, typography: Typography) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderColor: colors.heroBlueStroke,
      borderRadius: 38,
      borderWidth: 2,
      flexDirection: 'row',
      height: 84,
      justifyContent: 'space-between',
      marginTop: -36,
      paddingLeft: 24,
      paddingRight: 16,
      shadowColor: colors.pageShadow,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.8,
      shadowRadius: 18,
      zIndex: 3,
      elevation: 4,
    },
    copyArea: {
      flexShrink: 1,
    },
    title: {
      color: colors.ink,
      fontSize: 20,
      fontWeight: '700',
      letterSpacing: -0.45,
      lineHeight: 27,
    },
    metaRow: {
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: 7,
    },
    metaText: {
      color: colors.slate,
      fontSize: 15,
      fontWeight: '600',
      letterSpacing: -0.25,
      marginLeft: 4,
    },
    dot: {
      color: colors.slate,
      fontSize: 16,
      marginHorizontal: 7,
      marginTop: -1,
    },
    progressRow: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    progressValue: {
      color: colors.ink,
      fontSize: 16,
      fontWeight: '500',
      letterSpacing: -0.25,
    },
    progressLabel: {
      color: colors.slate,
      fontSize: 15,
      fontWeight: '500',
      letterSpacing: -0.25,
    },
    playWrap: {
      alignItems: 'center',
      height: 66,
      justifyContent: 'center',
      marginLeft: 7,
      width: 66,
    },
    playIcon: {
      left: 22,
      position: 'absolute',
      top: 21,
    },
    pressed: {
      opacity: 0.82,
      transform: [{ scale: 0.99 }],
    },
  });
