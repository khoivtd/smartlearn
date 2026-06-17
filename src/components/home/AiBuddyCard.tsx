import { StyleSheet, Text, View } from 'react-native';

import { BulbIcon, GirlPencilIllustration, RobotBuddyIcon, SparkleIcon } from './SmartLearnSvgs';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Spacing, spacing } from '@/theme/spacing';
import { useMemo } from 'react';
import { Colors, Typography } from '@/theme';

export function AiBuddyCard() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, spacing, typography),
    [colors, spacing, typography, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <View pointerEvents="none" style={styles.backgroundCircleOne} />
      <View pointerEvents="none" style={styles.backgroundCircleTwo} />

      <View style={styles.leftContent}>
        <View style={styles.robotWrap}>
          <SparkleIcon size={13} style={styles.sparkleTop} />
          <SparkleIcon size={9} style={styles.sparkleBottom} />
          <RobotBuddyIcon size={55} />
        </View>
        <View style={styles.copyWrap}>
          <Text style={styles.eyebrow}>Your A.i buddy</Text>
          <Text style={styles.title}>You’re learning great today!</Text>
        </View>
      </View>

      <GirlPencilIllustration width={118} height={118} style={styles.girl} />
      <BulbIcon size={36} style={styles.bulb} />
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, spacing: Spacing, typography: Typography) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.heroBlue,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      height: 154,
      marginTop: 34,
      overflow: 'hidden',
      paddingHorizontal: 20,
      paddingTop: 28,
    },
    backgroundCircleOne: {
      borderColor: '#F8FBFE',
      borderRadius: 140,
      borderWidth: 18,
      height: 210,
      position: 'absolute',
      right: -78,
      top: 22,
      width: 210,
    },
    backgroundCircleTwo: {
      borderColor: '#F5FAFE',
      borderRadius: 120,
      borderWidth: 13,
      height: 175,
      position: 'absolute',
      right: -45,
      top: 47,
      width: 175,
    },
    leftContent: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    robotWrap: {
      height: 61,
      justifyContent: 'center',
      width: 61,
    },
    sparkleTop: {
      position: 'absolute',
      right: -4,
      top: 1,
      zIndex: 2,
    },
    sparkleBottom: {
      bottom: 9,
      left: -3,
      position: 'absolute',
      zIndex: 2,
    },
    copyWrap: {
      marginLeft: 13,
      maxWidth: 220,
    },
    eyebrow: {
      color: colors.slate,
      fontSize: 16,
      fontWeight: '500',
      letterSpacing: -0.45,
      lineHeight: 21,
    },
    title: {
      color: colors.ink,
      fontSize: 18,
      fontWeight: '700',
      letterSpacing: -0.4,
      lineHeight: 24,
      marginTop: 4,
    },
    girl: {
      position: 'absolute',
      right: 23,
      top: -3,
    },
    bulb: {
      position: 'absolute',
      right: 20,
      top: 43,
    },
  });
