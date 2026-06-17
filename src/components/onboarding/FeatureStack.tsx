import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Typography, Colors } from '@/theme';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from 'react-native-svg';

type FeatureStackProps = {
  scale: number;
  top: number;
};

function LightBulb({ size }: { size: number }) {
  const { colors } = useAppTheme();

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      accessibilityRole="image"
      accessibilityLabel="Idea light bulb"
    >
      <G transform="rotate(14 18 18)">
        <Path
          d="M18 4.5c-6 0-10.8 4.4-10.8 10 0 3.6 2 6.5 4.9 8.3.8.5 1.3 1.4 1.3 2.3v.7h9.2v-.7c0-1 .5-1.8 1.4-2.4 2.9-1.9 4.8-4.8 4.8-8.3 0-5.5-4.8-9.9-10.8-9.9Z"
          fill="#FDD021"
          stroke={colors.navy}
          strokeWidth="2.1"
        />
        <Path
          d="M14.1 28.5h7.8M15 31.2h6"
          stroke={colors.navy}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <Path
          d="M16 19.8c0-3.3 4.1-3.3 4.1-6.5 0-1.5-1.1-2.7-2.7-2.7-1.4 0-2.5.8-3.1 2"
          stroke={colors.navy}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <Circle cx="17.8" cy="22.4" r="1.1" fill={colors.navy} />
      </G>
      <Line
        x1="5"
        y1="27"
        x2="1.8"
        y2="30.2"
        stroke="#FDD021"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Line
        x1="3.8"
        y1="22.6"
        x2=".7"
        y2="23.5"
        stroke="#FDD021"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function Star({ size }: { size: number }) {
  const { colors } = useAppTheme();

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 42 42"
      accessibilityRole="image"
      accessibilityLabel="Decorative star"
    >
      <Polygon
        points="21,1.5 25.8,16.4 41.5,16.4 28.8,25.6 33.6,40.5 21,31.3 8.4,40.5 13.2,25.6 .5,16.4 16.2,16.4"
        fill={colors.navyMuted}
      />
    </Svg>
  );
}

export function FeatureStack({ scale, top }: FeatureStackProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();
  const styles = createStyles(responsiveScale.scale, colors, typography);

  return (
    <View pointerEvents="none" style={[styles.container, { top }]}>
      <View style={styles.pinkCard}>
        <Text style={styles.pinkText}>Instant Feedback</Text>
      </View>

      <View style={styles.greenCard}>
        <Text style={styles.greenText}>Fun Games &amp; Activities</Text>
      </View>

      <View style={styles.starWrap}>
        <Star size={Math.round(32 * scale)} />
      </View>
      <View style={styles.bulbWrap}>
        <LightBulb size={Math.round(34 * scale)} />
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: Math.round(160 * scale),
    },
    pinkCard: {
      position: 'absolute',
      top: Math.round(7 * scale),
      left: Math.round(111 * scale),
      width: Math.round(226 * scale),
      height: Math.round(71 * scale),
      borderRadius: Math.round(21 * scale),
      backgroundColor: colors.pinkCard,
      justifyContent: 'center',
      alignItems: 'center',
      transform: [{ rotate: '-7.5deg' }],
    },
    pinkText: {
      color: colors.ink,
      fontFamily: typography.fontFamily.bold,
      fontSize: Math.round(16.5 * scale),
      letterSpacing: -0.3,
      transform: [{ rotate: '2deg' }],
    },
    greenCard: {
      position: 'absolute',
      top: Math.round(75 * scale),
      left: Math.round(62 * scale),
      width: Math.round(292 * scale),
      height: Math.round(69 * scale),
      borderRadius: Math.round(20 * scale),
      backgroundColor: colors.greenCard,
      justifyContent: 'center',
      paddingLeft: Math.round(32 * scale),
      transform: [{ rotate: '4.5deg' }],
    },
    greenText: {
      color: colors.textSoft,
      fontFamily: typography.fontFamily.bold,
      fontSize: Math.round(15.5 * scale),
      letterSpacing: -0.25,
    },
    starWrap: {
      position: 'absolute',
      top: Math.round(118 * scale),
      left: Math.round(25 * scale),
      transform: [{ rotate: '-19deg' }],
    },
    bulbWrap: {
      position: 'absolute',
      top: Math.round(45 * scale),
      right: Math.round(36 * scale),
    },
  });
