import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

import { useAppTheme } from '@/hooks/useAppTheme';

type LearnerIllustrationProps = {
  width: number;
  height: number;
};

export function LearnerIllustration({ width, height }: LearnerIllustrationProps) {
  const { colors } = useAppTheme();

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 220 240"
      accessibilityRole="image"
      accessibilityLabel="Child learning illustration"
    >
      <G transform="translate(28 145) rotate(-8)">
        <Path
          d="M48 14c-19 1.3-36.1 18.2-39 41.3-2.7 22.3 8.3 39.1 23.4 48.4 12.4 7.6 20.6 12 28.3 21 5.7 6.7 12.4 18.7 22.8 17.3 8.9-1.2 6.7-12.3 17.2-11.2 8.8.9 15.2 10.3 25.3 4.8 8.6-4.7 11.4-19.7 16.3-32.2 4.4-11.3 15.4-23.4 11.6-44.6-3.7-20.8-21.1-36.8-41.4-40.1-25.8-4.2-39.7 11.3-64.5-4.7Z"
          fill={colors.apple}
          stroke={colors.navyMuted}
          strokeWidth="4.8"
          strokeLinejoin="round"
        />
        <Path
          d="M50 37c-7 8-11 20-10 32M34 58c-1.8 6.3-1.8 12.6 0 18.6M130 99c-1.9 4.9-2.5 9.8-1.7 14.3M146 93c-1.7 6.3-2.6 11.2-2.7 15"
          stroke={colors.navyMuted}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </G>

      <G transform="translate(21 125) rotate(8)">
        <Path
          d="M7 17C37 7 58 14 79 38 46 45 25 38 7 17Z"
          fill={colors.illustrationBlue}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M15 18 72 37M32 14l6 25M49 19l-1 25"
          stroke={colors.navyMuted}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </G>

      <G transform="translate(82 48)">
        <Path
          d="M40 57c-2 12-6.5 20.4-11 28.5-7.5 13.2-9.5 26.6-3.8 41.5 18.1 8.6 36.2 9.6 54.3 3.9 6.8-19.6 7.9-37-1.5-52.7-4.7-7.9-8.8-15.4-10.4-24.8L40 57Z"
          fill={colors.illustrationBlue}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M37 71c8 9.8 24.2 11.7 36.5 3.8"
          stroke={colors.navyMuted}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        <Path
          d="M36.2 16c-8.8 6.8-13.7 18.5-11.8 31.8 2.6 18.1 17.1 30.7 33.1 28.4C73.4 74 84 57.6 81.4 39.4c-2.6-18.1-17-30.8-32.9-28.5-4.4.6-8.6 2.4-12.3 5.1Z"
          fill={colors.illustrationSkin}
          stroke={colors.navyMuted}
          strokeWidth="4"
        />
        <Circle cx="39.2" cy="44.4" r="6" fill={colors.blush} />
        <Circle cx="72.3" cy="48.2" r="6" fill={colors.blush} />
        <Ellipse
          cx="41.8"
          cy="35.6"
          rx="3.2"
          ry="5.5"
          fill={colors.navyMuted}
          transform="rotate(-8 41.8 35.6)"
        />
        <Ellipse
          cx="63.4"
          cy="31.5"
          rx="3.1"
          ry="5.4"
          fill={colors.navyMuted}
          transform="rotate(-8 63.4 31.5)"
        />
        <Path
          d="M53 52.5c3.8 5.1 10.2 3.8 12.8-2"
          stroke={colors.navyMuted}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        <Path
          d="M23 24c5-15.7 18.4-10.8 29-17.7 5.6-3.7 9.6-8.7 14.2-2.3 3.6 5.1 1.2 10.8 1.2 10.8 9.9-7.8 16.8-1.1 14.9 9.2-1.6 8.8-8.4 14.2-8.4 14.2-18.4-12-34.1-9.5-50.9-14.2Z"
          fill={colors.apple}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M31.5 19.5c13.7 7.3 26.4 3.8 39.5 13.7M34 9.8c13.1 8.3 25.8 2.9 40.4 12.7"
          stroke={colors.navyMuted}
          strokeWidth="3.1"
          strokeLinecap="round"
          fill="none"
        />

        <Path
          d="M24.6 97.8c-14.8 3.2-21.8 1.2-26.5-4.3-3.6-4.1-2.9-10.2 1.1-13.2 4.2-3.2 9.8-1.7 13.5 2.1 2.3 2.3 6.4 4 14.8 2.5"
          fill={colors.illustrationSkin}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M76 85c11 11.3 19.8 15.1 27.1 11.4 5-2.5 6.5-8.5 3.5-12.8-3-4.4-8.7-4.9-13.2-1.9-3.4 2.2-8.2-1.7-14.5-8.1"
          fill={colors.illustrationSkin}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <G transform="translate(13 89)">
          <Circle cx="21" cy="11" r="2.3" fill={colors.navyMuted} />
          <Circle cx="34" cy="13" r="2.3" fill={colors.navyMuted} />
          <Circle cx="47" cy="9" r="2.3" fill={colors.navyMuted} />
          <Circle cx="28" cy="27" r="2.3" fill={colors.navyMuted} />
          <Circle cx="43" cy="29" r="2.3" fill={colors.navyMuted} />
          <Circle cx="55" cy="23" r="2.3" fill={colors.navyMuted} />
        </G>
      </G>

      <G transform="translate(107 130)">
        <Path
          d="M63.4 14.4C36.9 6.1 20.5 10.8 8.4 25.4 18.2 45.9 40.9 51.3 77.2 41.8c-1.7-13.2-6.3-22.2-13.8-27.4Z"
          fill={colors.navy}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M77 39.5c28.8 8.1 44.7 19.7 57.1 39.6 3.7 5.9 1.8 13.7-4.1 17.3-5.6 3.5-13 1.8-16.8-3.6-13.2-19.4-26.5-26.5-49.5-33.2"
          fill={colors.navy}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M64.2 57.3c-1.8 17.5-2.3 32.3-1.6 48.7.3 6.7 5.7 12 12.4 12h29.6c5.7 0 9.9-5.3 8.6-10.9-1-4.5-5-7.6-9.6-7.6H86.9c-.7-15.8.2-28.8 3.1-43.1"
          fill={colors.navy}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M133.2 79c8.3-2.7 16.1-6.7 22.9-12.2 4.1-3.3 10-2.9 13.6.9 4.2 4.4 3.5 11.5-1.4 15-10.2 7.4-20.3 12.3-32.1 16.2"
          fill={colors.white}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M73.2 113.5h35.4c5.4 0 10.1 3.8 11.3 9.1-12.5 4.8-30.8 3.4-49-4.3 0-2.7.8-4.3 2.3-4.8Z"
          fill={colors.white}
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </G>

      <G transform="translate(145 72) rotate(4)">
        <Path
          d="M10 23h40c4.4 0 8 3.6 8 8v41c0 4.4-3.6 8-8 8H10V23Z"
          fill={colors.white}
          stroke={colors.navyMuted}
          strokeWidth="4"
        />
        <Path
          d="M10 23 2 10v66l8 4V23Z"
          fill="#EAF2FF"
          stroke={colors.navyMuted}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Path
          d="M18 37h28M18 49h28M18 61h18"
          stroke="#A3B4CF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
}
