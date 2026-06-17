import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  BookIcon,
  ClockIcon,
  ColorLessonIllustration,
  LettersIcon,
  LettersLessonIllustration,
  PaletteIcon,
  PlayTriangleIcon,
} from './SmartLearnSvgs';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Spacing, spacing, Typography } from '@/theme';
import type { Lesson as LessonCard } from '@/types/domain';
import { router } from 'expo-router';

type LessonCardProps = {
  lessonCard: LessonCard;
};

export function LessonCard({ lessonCard: lessionCard }: LessonCardProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, spacing, typography),
    [colors, spacing, typography, responsiveScale.scale],
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${lessionCard.title}: ${lessionCard.subtitle.replace('\n', ' ')}, ${lessionCard.lessons} lessons, ${lessionCard.minutes} minutes. Start learning`}
      style={({ pressed }) => [
        styles.card,
        lessionCard.categoryId === 'colors' ? styles.colorsCard : styles.lettersCard,
        pressed && styles.pressed,
      ]}
      onPress={() => router.push(`/lesson/${lessionCard.id}`)}
    >
      <View pointerEvents="none" style={styles.ringLarge} />
      <View pointerEvents="none" style={styles.ringSmall} />

      <View style={styles.iconBubble}>
        {lessionCard.categoryId === 'colors' ? (
          <PaletteIcon size={36} />
        ) : (
          <LettersIcon size={38} />
        )}
      </View>

      <View style={styles.metaPillsRow}>
        {lessionCard.lessons && lessionCard.lessons > 0 ? (
          <View style={[styles.metaPill, styles.firstMetaPill]}>
            <BookIcon size={16} color={colors.teal} />
            <Text style={styles.metaPillText}>{lessionCard.lessons} lessons</Text>
          </View>
        ) : null}

        {lessionCard.minutes && lessionCard.minutes > 0 ? (
          <View style={styles.metaPill}>
            <ClockIcon size={16} color={colors.teal} />
            <Text style={styles.metaPillText}>{lessionCard.minutes} min</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.title}>{lessionCard.title}</Text>
      <Text style={styles.subtitle}>{lessionCard.subtitle}</Text>

      {lessionCard.categoryId === 'colors' ? (
        <ColorLessonIllustration width={224} height={190} style={styles.colorsIllustration} />
      ) : (
        <LettersLessonIllustration width={170} height={199} style={styles.lettersIllustration} />
      )}

      <View style={styles.ctaBar}>
        <Text numberOfLines={1} style={styles.ctaText}>
          Start learning
        </Text>
        <View style={styles.ctaPlayCircle}>
          <PlayTriangleIcon size={24} color={colors.navy} />
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (scale: number, colors: Colors, spacing: Spacing, typography: Typography) =>
  StyleSheet.create({
    card: {
      borderRadius: spacing.xl,
      height: 318,
      marginRight: 11,
      overflow: 'hidden',
      paddingHorizontal: 22,
      paddingTop: 22,
      width: 284,
    },
    colorsCard: {
      backgroundColor: colors.purpleCard,
    },
    lettersCard: {
      backgroundColor: colors.limeCard,
    },
    ringLarge: {
      borderColor: 'rgba(255,255,255,0.18)',
      borderRadius: 160,
      borderWidth: 18,
      bottom: -74,
      height: 235,
      position: 'absolute',
      right: -96,
      width: 235,
    },
    ringSmall: {
      borderColor: 'rgba(255,255,255,0.22)',
      borderRadius: 110,
      borderWidth: 13,
      bottom: 1,
      height: 142,
      position: 'absolute',
      right: -48,
      width: 142,
    },
    iconBubble: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: spacing.md,
      height: 58,
      justifyContent: 'center',
      width: 58,
    },
    metaPillsRow: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 5,
      position: 'absolute',
      right: 14,
      top: 22,
    },
    metaPill: {
      alignItems: 'center',
      backgroundColor: colors.purplePill,
      borderRadius: spacing.md,
      flexDirection: 'row',
      height: 38,
      justifyContent: 'center',
      paddingHorizontal: 11,
    },
    firstMetaPill: {
      minWidth: 88,
    },
    metaPillText: {
      color: colors.teal,
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: -0.18,
      marginLeft: 5,
    },
    title: {
      color: colors.slate,
      fontSize: 16,
      fontWeight: '500',
      letterSpacing: -0.35,
      marginTop: 22,
    },
    subtitle: {
      color: colors.ink,
      fontSize: 29,
      fontWeight: '700',
      letterSpacing: -1.2,
      lineHeight: 37,
      marginTop: 7,
    },
    colorsIllustration: {
      bottom: 56,
      position: 'absolute',
      right: 30,
    },
    lettersIllustration: {
      bottom: 52,
      position: 'absolute',
      right: 8,
      transform: [{ rotate: '-9deg' }],
    },
    ctaBar: {
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.82)',
      borderRadius: spacing.md,
      bottom: 13,
      flexDirection: 'row',
      height: 63,
      justifyContent: 'space-between',
      left: 12,
      paddingLeft: 22,
      paddingRight: 10,
      position: 'absolute',
      right: 12,
      shadowColor: '#D5C1EE',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
    },
    ctaText: {
      color: colors.teal,
      flex: 1,
      fontSize: 20,
      fontWeight: '800',
      letterSpacing: -0.55,
    },
    ctaPlayCircle: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: spacing.md,
      height: 50,
      justifyContent: 'center',
      width: 50,
    },
    pressed: {
      opacity: 0.85,
      transform: [{ scale: 0.99 }],
    },
  });
