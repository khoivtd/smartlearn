import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Typography } from '@/theme';
import { TopicTab } from '@/types/domain';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

type TopicTabsProps = {
  tabs: TopicTab[];
  selectedId: string;
};

export function TopicTabs({ tabs, selectedId }: TopicTabsProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      style={styles.scrollView}
    >
      {tabs.map((tab) => {
        const selected = tab.id === selectedId;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            style={[styles.tab, selected && styles.selectedTab]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    scrollView: {
      marginTop: 20,
    },
    content: {
      gap: 10,
      paddingRight: 18,
    },
    tab: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderColor: colors.stroke,
      borderRadius: 100,
      borderWidth: 1,
      justifyContent: 'center',
      minWidth: 121,
      paddingHorizontal: 18,
      paddingVertical: 13,
    },
    selectedTab: {
      backgroundColor: colors.navy,
      borderColor: colors.navy,
    },
    label: {
      color: colors.chipText,
      fontSize: 18,
      fontWeight: '500',
    },
    selectedLabel: {
      color: colors.white,
    },
  });
