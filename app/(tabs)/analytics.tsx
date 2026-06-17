import React from 'react';
import { View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import styles from '../analytics/analytics.styles';
import { Header } from '@/components/analytics/Header';
import { StreakCard } from '@/components/analytics/StreakCard';
import { SkillProgressCard } from '@/components/analytics/SkillProgressCard';

export default function AnalyticsScreen() {
  return (
    <Screen scroll>
      <View style={styles.stack}>
        <View style={styles.screenPadding}>
          <Header />
          <StreakCard />
          <SkillProgressCard />
        </View>
      </View>
    </Screen>
  );
}
