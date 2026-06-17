import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProgressChart } from './ProgressChart';
import { ChevronDownIcon } from './SmartLearnSvgs';
import { TopicTabs } from './TopicTabs';
import { chartData } from '@/data/analytics';
import { useMemo } from 'react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Typography } from '@/theme';
import { analyticsRepository } from '@/services/repositories/analyticsRepository';
import { useQuery } from '@tanstack/react-query';

export function SkillProgressCard() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const skills = useQuery({
    queryKey: ['analytics', 'skills'],
    queryFn: analyticsRepository.getSkillScores,
  });

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Skill progress</Text>
          <Text style={styles.subtitle}>Avg improvement this week</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Filter by this week"
          style={styles.filterPill}
        >
          <Text style={styles.filterText}>This Week</Text>
          <ChevronDownIcon size={18} />
        </Pressable>
      </View>

      <TopicTabs tabs={skills.data || []} selectedId="letters" />
      <ProgressChart data={chartData} />
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.paleBlue,
      borderRadius: 34,
      marginTop: 28,
      paddingHorizontal: 18,
      paddingTop: 24,
      paddingBottom: 32,
    },
    headerRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    title: {
      color: colors.ink,
      fontSize: 31,
      fontWeight: '700',
      letterSpacing: -1.1,
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: 19,
      fontWeight: '500',
      marginTop: 8,
    },
    filterPill: {
      alignItems: 'center',
      backgroundColor: '#EEF3F6',
      borderRadius: 100,
      flexDirection: 'row',
      gap: 10,
      paddingHorizontal: 18,
      paddingVertical: 16,
    },
    filterText: {
      color: '#163B5B',
      fontSize: 17,
      fontWeight: '700',
    },
  });
