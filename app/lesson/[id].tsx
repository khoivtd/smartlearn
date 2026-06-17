import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { HeaderHero } from '@/components/lesson/HeaderHero';
import { AiBuddyProgressCard } from '@/components/lesson/AiBuddyProgressCard';
import { LessonTimeline } from '@/components/lesson/LessonTimeline';
import { Colors, spacing, Typography } from '@/theme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function LessonDetailScreen() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  return (
    <Screen scroll contentContainerStyle={styles.scrollContent}>
      <View style={styles.stack}>
        <View style={styles.heroSection}>
          <HeaderHero />

          <View style={styles.aiCardWrap}>
            <AiBuddyProgressCard />
          </View>
        </View>

        <View style={styles.timelineSection}>
          <LessonTimeline />
        </View>
      </View>
    </Screen>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: colors.background,
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 148,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stack: {
      gap: spacing.xl,
    },
    heroSection: {
      backgroundColor: colors.hero,
      borderBottomLeftRadius: 36,
      borderBottomRightRadius: 36,
      overflow: 'hidden',
      paddingBottom: 18,
    },
    aiCardWrap: {
      paddingHorizontal: 16,
    },
    timelineSection: {
      backgroundColor: colors.background,
      paddingTop: 18,
    },
  });
