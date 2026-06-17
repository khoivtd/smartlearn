import { StyleSheet, Text, View } from 'react-native';

import { BotIcon, FlameIcon } from './SmartLearnSvgs';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Colors, spacing, Spacing, Typography } from '@/theme';
import { analyticsRepository } from '@/services/repositories/analyticsRepository';
import { useQuery } from '@tanstack/react-query';

export function StreakCard() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography, spacing),
    [colors, typography, responsiveScale.scale, spacing],
  );

  const weekly = useQuery({
    queryKey: ['analytics', 'weekly'],
    queryFn: analyticsRepository.getWeeklyProgress,
  });

  const currentIndex = weekly.data?.findIndex((day) => day.current) ?? -1;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Your streak</Text>
        <View style={styles.scorePill}>
          <Text style={styles.scorePrimary}>3822</Text>
          <Text style={styles.scoreSecondary}>/5000</Text>
        </View>
      </View>

      <View style={styles.timelineWrap}>
        <View style={styles.segmentRow}>
          {weekly.data?.map((day, index) => (
            <View
              key={day.label}
              style={[
                styles.segment,
                index < currentIndex ? styles.segmentDone : styles.segmentPending,
              ]}
            >
              <View
                style={[
                  styles.segmentTick,
                  index < currentIndex ? styles.segmentTickDone : styles.segmentTickPending,
                ]}
              />
            </View>
          ))}
        </View>

        <View style={styles.currentMarker}>
          <FlameIcon size={34} />
        </View>
      </View>

      <View style={styles.daysRow}>
        {weekly.data?.map((day) => (
          <Text
            key={day.label}
            style={[
              styles.dayLabel,
              day.current && styles.currentDayLabel,
              !day.completed && !day.current && styles.futureDayLabel,
            ]}
          >
            {day.label}
          </Text>
        ))}
      </View>

      <View style={styles.footerBar}>
        <BotIcon size={33} />
        <Text style={styles.closeIcon}>×</Text>
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography, spacing: Spacing) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.white,
      borderRadius: spacing.xxl,
      paddingHorizontal: 18,
      paddingTop: 22,
      paddingBottom: 14,
    },
    headerRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    title: {
      color: colors.ink,
      fontSize: 28,
      fontWeight: '600',
      letterSpacing: -0.9,
    },
    scorePill: {
      alignItems: 'baseline',
      backgroundColor: '#FBFBFB',
      borderRadius: 100,
      flexDirection: 'row',
      paddingHorizontal: 20,
      paddingVertical: 13,
    },
    scorePrimary: {
      color: colors.ink,
      fontSize: 20,
      fontWeight: '700',
    },
    scoreSecondary: {
      color: colors.textSecondary,
      fontSize: 20,
      fontWeight: '500',
    },
    timelineWrap: {
      justifyContent: 'center',
      marginTop: 20,
    },
    segmentRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    segment: {
      alignItems: 'center',
      borderRadius: 100,
      flex: 1,
      height: 40,
      justifyContent: 'center',
      marginHorizontal: 3,
    },
    segmentDone: {
      backgroundColor: colors.paleGreen,
    },
    segmentPending: {
      backgroundColor: '#FAFAFA',
    },
    segmentTick: {
      borderRadius: 1,
      height: 18,
      width: 2,
    },
    segmentTickDone: {
      backgroundColor: '#6CA448',
    },
    segmentTickPending: {
      backgroundColor: '#D6D9DE',
    },
    currentMarker: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: 100,
      height: 68,
      justifyContent: 'center',
      position: 'absolute',
      left: '50%',
      marginLeft: -34,
      width: 68,
    },
    daysRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 14,
      paddingHorizontal: 6,
    },
    dayLabel: {
      color: colors.ink,
      fontSize: 17,
      fontWeight: '500',
    },
    currentDayLabel: {
      color: colors.textSecondary,
    },
    futureDayLabel: {
      color: colors.textSecondary,
    },
    footerBar: {
      alignItems: 'center',
      backgroundColor: '#FBFBFB',
      borderRadius: 100,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 18,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    closeIcon: {
      color: colors.ink,
      fontSize: 34,
      fontWeight: '300',
      lineHeight: 34,
      paddingHorizontal: 10,
    },
  });
