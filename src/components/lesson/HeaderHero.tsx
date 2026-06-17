import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BackArrowIcon, BookIcon, ClockIcon, HeroIllustration } from './SmartLearnSvgs';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { useMemo } from 'react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';

export function HeaderHero() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton}>
        <BackArrowIcon size={30} />
      </Pressable>

      <View style={styles.contentRow}>
        <View style={styles.leftContent}>
          <Text style={styles.eyebrow}>Letters</Text>
          <Text style={styles.title}>Learn ABC with{`\n`}fun sounds</Text>

          <View style={styles.metricsRow}>
            <View style={styles.metricPill}>
              <BookIcon />
              <Text style={styles.metricText}>26 lessons</Text>
            </View>
            <View style={styles.metricPill}>
              <ClockIcon />
              <Text style={styles.metricText}>1hr 30 min</Text>
            </View>
          </View>
        </View>

        <View style={styles.illustrationWrap}>
          <View style={styles.arcOne} />
          <View style={styles.arcTwo} />
          <HeroIllustration width={240} height={212} />
        </View>
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.hero,
      paddingTop: 14,
      paddingHorizontal: 16,
      paddingBottom: 22,
    },
    backButton: {
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.35)',
      borderRadius: 100,
      height: 52,
      justifyContent: 'center',
      width: 52,
    },
    contentRow: {
      flexDirection: 'row',
      marginTop: 16,
      minHeight: 285,
    },
    leftContent: {
      flex: 1,
      paddingTop: 14,
      zIndex: 2,
    },
    eyebrow: {
      color: '#7887A1',
      fontSize: 23,
      fontWeight: '400',
    },
    title: {
      color: colors.ink,
      fontSize: 32,
      fontWeight: '500',
      letterSpacing: -1.2,
      lineHeight: 41,
      marginTop: 6,
    },
    metricsRow: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 18,
    },
    metricPill: {
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.35)',
      borderRadius: 100,
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 14,
    },
    metricText: {
      color: '#103B5B',
      fontSize: 16,
      fontWeight: '600',
    },
    illustrationWrap: {
      alignItems: 'flex-end',
      bottom: -5,
      position: 'absolute',
      right: -12,
    },
    arcOne: {
      borderColor: 'rgba(255,255,255,0.24)',
      borderRadius: 180,
      borderWidth: 18,
      height: 240,
      position: 'absolute',
      right: 18,
      top: 0,
      width: 240,
    },
    arcTwo: {
      borderColor: 'rgba(255,255,255,0.16)',
      borderRadius: 150,
      borderWidth: 12,
      height: 190,
      position: 'absolute',
      right: 48,
      top: 28,
      width: 190,
    },
  });
