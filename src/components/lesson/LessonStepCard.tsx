import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { ClockIcon, PlayIcon } from './SmartLearnSvgs';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Colors, spacing, Typography } from '@/theme';
import { LessonStep } from '@/types/domain';

type LessonStepCardProps = {
  item: LessonStep;
};

export function LessonStepCard({ item }: LessonStepCardProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const disabled = item.status === 'disabled';

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: item.backgroundColor },
        disabled && styles.disabledCard,
      ]}
    >
      <View style={styles.topRow}>
        <Text style={[styles.title, disabled && styles.disabledText]}>{item.title}</Text>
        <View style={[styles.durationPill, disabled && styles.disabledPill]}>
          <ClockIcon color={disabled ? '#BAC1C8' : '#103B5B'} />
          <Text style={[styles.durationText, disabled && styles.disabledPillText]}>
            {item.duration}
          </Text>
        </View>
      </View>

      <Text style={[styles.description, disabled && styles.disabledText]}>{item.description}</Text>

      <View style={styles.bottomRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={item.cta}
          style={[styles.ctaButton, disabled && styles.disabledCta]}
          onPress={() => {
            if (!disabled) {
              console.log(`CTA pressed for step ${item.order}`);

              Alert.alert('Practice started', 'This is ready for your real exercise engine.');

              return;
            }
          }}
        >
          <Text style={[styles.ctaText, disabled && styles.disabledPillText]}>{item.cta}</Text>
          <View style={[styles.playCircle, disabled && styles.disabledPlayCircle]}>
            <PlayIcon color={disabled ? '#FFFFFF' : '#FFFFFF'} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    card: {
      borderRadius: spacing.xxl,
      minHeight: 175,
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 18,
    },
    disabledCard: {
      opacity: 0.78,
    },
    topRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    title: {
      color: colors.ink,
      flex: 1,
      fontSize: 26,
      fontWeight: '500',
      letterSpacing: -0.7,
      marginRight: 12,
    },
    description: {
      color: colors.body,
      fontSize: 18,
      fontWeight: '400',
      lineHeight: 33,
      marginTop: 18,
      maxWidth: '74%',
    },
    durationPill: {
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.42)',
      borderRadius: 100,
      flexDirection: 'row',
      gap: 7,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    durationText: {
      color: '#103B5B',
      fontSize: 16,
      fontWeight: '600',
    },
    bottomRow: {
      alignItems: 'flex-end',
      flex: 1,
      justifyContent: 'flex-end',
    },
    ctaButton: {
      alignItems: 'center',
      alignSelf: 'flex-end',
      backgroundColor: 'rgba(255,255,255,0.88)',
      borderRadius: 100,
      flexDirection: 'row',
      gap: 14,
      paddingLeft: 18,
      paddingRight: 8,
      paddingVertical: 8,
    },
    ctaText: {
      color: '#103B5B',
      fontSize: 17,
      fontWeight: '700',
    },
    playCircle: {
      alignItems: 'center',
      backgroundColor: colors.navy,
      borderRadius: 100,
      height: 42,
      justifyContent: 'center',
      width: 42,
    },
    disabledText: {
      color: '#B9BDC3',
    },
    disabledPill: {
      backgroundColor: 'rgba(255,255,255,0.26)',
    },
    disabledPillText: {
      color: '#BAC1C8',
    },
    disabledCta: {
      backgroundColor: 'rgba(255,255,255,0.7)',
    },
    disabledPlayCircle: {
      backgroundColor: '#8A8F9A',
    },
  });
