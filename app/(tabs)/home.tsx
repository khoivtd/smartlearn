import React, { useMemo } from 'react';
import { StyleSheet, ActivityIndicator, View, Platform } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Screen } from '@/components/ui/Screen';
import { GreetingHeader } from '@/components/home/GreetingHeader';
import { AiBuddyCard } from '@/components/home/AiBuddyCard';
import { TodaysPickCard } from '@/components/home/TodaysPickCard';
import { lessonRepository } from '@/services/repositories/lessonRepository';
import { AppText } from '@/components/ui/AppText';
import { CategoryHeaders } from '@/components/home/CategoryHeaders';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { spacing } from '@/theme';
import { LessonCarousel } from '@/components/home/LessonCarousel';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const lessonsQuery = useQuery({ queryKey: ['lessons'], queryFn: lessonRepository.listLessons });

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 10) + 104 }}>
      <View style={styles.stack}>
        {lessonsQuery.isLoading ? (
          <ActivityIndicator />
        ) : lessonsQuery.data?.length ? (
          <>
            <View style={styles.screenPadding}>
              <GreetingHeader />
              <AiBuddyCard />
              <TodaysPickCard />
              <AppText style={styles.sectionTitle}>Let’s learn</AppText>
            </View>

            <View style={styles.chipsWrap}>
              <CategoryHeaders />
            </View>

            <LessonCarousel
              lessons={lessonsQuery.data.slice()}
              lessonsContentStyle={styles.lessonsContent}
            />
          </>
        ) : (
          <AppText muted>No lessons available.</AppText>
        )}
      </View>
    </Screen>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    stack: {
      gap: spacing.xl,
    },
    section: {
      gap: spacing.md,
    },
    scrollContent: {
      paddingTop: Platform.select({ ios: 11, android: 16, default: 12 }),
    },
    screenPadding: {
      paddingHorizontal: spacing.lg,
    },
    sectionTitle: {
      color: colors.ink,
      fontSize: 29,
      fontWeight: '700',
      letterSpacing: -1.2,
      lineHeight: 38,
      marginTop: 22,
    },
    chipsWrap: {
      marginTop: 19,
      paddingLeft: spacing.lg,
    },
    lessonsContent: {
      paddingLeft: spacing.lg,
      paddingRight: spacing.lg,
      paddingTop: 11,
    },
  });
