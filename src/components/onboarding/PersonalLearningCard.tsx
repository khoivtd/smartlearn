import { StyleSheet, Text, View } from 'react-native';

import { LearnerIllustration } from './LearnerIllustration';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Typography } from '@/theme';

type PersonalLearningCardProps = {
  scale: number;
  top: number;
};

const scaled = (value: number, scale: number) => Math.round(value * scale);

export function PersonalLearningCard({ scale, top }: PersonalLearningCardProps) {
  const { colors, typography } = useAppTheme();
  const responsiveScale = useResponsiveScale();
  const styles = createStyles(responsiveScale.scale, colors, typography);

  return (
    <View style={[styles.wrap, { top }]}>
      <View style={styles.rotatedBackground} />

      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Personalized
        </Text>

        <View style={styles.pill}>
          <Text style={styles.pillText}>Learning</Text>
        </View>

        <Text style={styles.description}>
          Lessons adapt to your child&apos;s{''}pace, focusing on what they{''}
          need most.
        </Text>

        <View
          style={styles.pagination}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <View style={styles.activeDot} />
          <View style={styles.inactiveDot} />
          <View style={styles.inactiveDot} />
        </View>
      </View>

      <View style={styles.illustrationWrap} pointerEvents="none">
        <LearnerIllustration width={scaled(222, scale)} height={scaled(242, scale)} />
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: Math.round(26 * scale),
      width: Math.round(344 * scale),
      height: Math.round(334 * scale),
    },
    rotatedBackground: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: Math.round(344 * scale),
      height: Math.round(306 * scale),
      borderRadius: Math.round(27 * scale),
      backgroundColor: colors.cardBlue,
      transform: [{ rotate: '-1.5deg' }],
    },
    content: {
      position: 'absolute',
      top: Math.round(42 * scale),
      left: Math.round(30 * scale),
      right: Math.round(22 * scale),
      zIndex: 2,
    },
    title: {
      color: colors.ink,
      fontFamily: typography.fontFamily.medium,
      fontSize: Math.round(31 * scale),
      lineHeight: Math.round(37 * scale),
      letterSpacing: -1.2,
    },
    pill: {
      marginTop: Math.round(7 * scale),
      width: Math.round(138 * scale),
      height: Math.round(39 * scale),
      borderRadius: Math.round(20 * scale),
      backgroundColor: colors.learningBlue,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pillText: {
      color: colors.white,
      fontFamily: typography.fontFamily.medium,
      fontSize: Math.round(27 * scale),
      lineHeight: Math.round(31 * scale),
      letterSpacing: -0.9,
    },
    description: {
      marginTop: Math.round(23 * scale),
      color: colors.textMuted,
      fontFamily: typography.fontFamily.regular,
      fontSize: Math.round(15.8 * scale),
      lineHeight: Math.round(21.5 * scale),
      letterSpacing: -0.2,
    },
    pagination: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Math.round(8 * scale),
      marginTop: Math.round(39 * scale),
      height: Math.round(10 * scale),
    },
    activeDot: {
      width: Math.round(27 * scale),
      height: Math.round(9 * scale),
      borderRadius: Math.round(9 * scale),
      backgroundColor: colors.navy,
    },
    inactiveDot: {
      width: Math.round(9 * scale),
      height: Math.round(9 * scale),
      borderRadius: Math.round(9 * scale),
      backgroundColor: colors.dotInactive,
      opacity: 0.72,
    },
    illustrationWrap: {
      position: 'absolute',
      right: Math.round(-28 * scale),
      bottom: Math.round(-8 * scale),
      zIndex: 3,
    },
  });
