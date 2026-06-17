import { useAppTheme } from '@/hooks/useAppTheme';
import Svg, { Circle, Defs, Path, Rect } from 'react-native-svg';

type IconProps = {
  size?: number;
  color?: string;
};

export function BackArrowIcon({ size = 30 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14.5 5 7.5 12l7 7"
        stroke={colors.ink}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M8.5 12h9" stroke={colors.ink} strokeWidth={2.2} strokeLinecap="round" />
    </Svg>
  );
}

export function BookIcon({ size = 18 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 6.5c0-1.1.9-2 2-2h5v14H7a2 2 0 0 0-2 2v-14Z"
        stroke={colors.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path
        d="M19 6.5c0-1.1-.9-2-2-2h-5v14h5a2 2 0 0 1 2 2v-14Z"
        stroke={colors.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ClockIcon({ size = 18, color = '#103B5B' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={2} />
      <Path
        d="M12 8v4l2.8 1.6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PlayIcon({ size = 16 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M6 4.5 15 10l-9 5.5v-11Z" fill={colors.white} />
    </Svg>
  );
}

export function CheckIcon({ size = 28 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="m5 12.5 4.2 4L19 7.5"
        stroke={colors.white}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BotIcon({ size = 34 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <Circle cx="22" cy="22" r="18" fill="#F8FAFF" stroke="#D7DEE8" />
      <Rect x="13" y="16" width="18" height="14" rx="7" fill="#28356B" />
      <Rect x="16" y="13" width="12" height="5" rx="2.5" fill="#28356B" />
      <Circle cx="18.5" cy="23" r="2.1" fill="#69E2FF" />
      <Circle cx="25.5" cy="23" r="2.1" fill="#69E2FF" />
      <Path d="M18 27.5c2 .8 6 .8 8 0" stroke="#A7F0FF" strokeWidth={1.8} strokeLinecap="round" />
      <Circle cx="12" cy="11" r="1.4" fill="#2F3B70" />
      <Circle cx="33.5" cy="10" r="1.4" fill="#2F3B70" />
      <Circle cx="8.5" cy="27.5" r="1.2" fill="#2F3B70" />
    </Svg>
  );
}

export function ProgressRing({ size = 70, progress = 12 }: { size?: number; progress?: number }) {
  const { colors } = useAppTheme();

  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Defs />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E9E8DC"
        strokeWidth={strokeWidth}
        fill="#FFFFFF"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={colors.greenSoft}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        rotation="120"
        origin={`${size / 2}, ${size / 2}`}
      />
    </Svg>
  );
}

export function HeroIllustration({
  width = 238,
  height = 210,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 238 210" fill="none">
      <Path
        d="M62 16c8-10 28-13 44-4 5 3 12 2 20 0 22-4 52 9 64 33 17 36-6 82-39 105-15 10-31 17-48 18-30 3-57-19-69-45-17-38-2-84 28-107Z"
        fill="#D9E8A3"
      />
      <Path d="M137 39c5 3 8 9 6 15-2 5-7 8-12 10l-19 6 2-18 11-13 12 0Z" fill="#24346F" />
      <Path
        d="M112 31c8-6 19-4 25 3 6 8 4 19-4 25-8 6-19 4-25-4-6-7-5-18 4-24Z"
        fill="#DAF06B"
        stroke="#24346F"
        strokeWidth="3"
      />
      <Path
        d="M89 44c6-5 15-4 20 2 4 6 3 14-3 19-6 5-15 4-20-2-5-6-3-15 3-19Z"
        fill="#88CE52"
        stroke="#24346F"
        strokeWidth="3"
      />
      <Path
        d="M129 80c18-5 38 7 45 26l9 27c8 23-1 49-23 61-24 12-54 2-67-22l-15-28c-7-14-6-31 2-45l10-17 39-2Z"
        fill="#26386F"
      />
      <Path
        d="M90 94c13-22 45-25 62-8 9 9 14 21 13 34l-3 43-80-11-2-28c-1-10 5-21 10-30Z"
        fill="#F4E24B"
        stroke="#24346F"
        strokeWidth="3"
      />
      <Path
        d="M97 108c2 0 4 2 4 4v3c0 2-2 4-4 4s-4-2-4-4v-3c0-2 2-4 4-4Zm19 3c2 0 4 2 4 4v3c0 2-2 4-4 4s-4-2-4-4v-3c0-2 2-4 4-4Zm19 3c2 0 4 2 4 4v3c0 2-2 4-4 4s-4-2-4-4v-3c0-2 2-4 4-4Z"
        fill="#24346F"
      />
      <Path
        d="M85 79c-2-22 13-43 35-46 18-2 35 9 42 25 10 24-5 49-24 61-13 8-33 11-46 1-7-5-7-27-7-41Z"
        fill="#D7E482"
      />
      <Path
        d="M104 60c17-7 35 5 37 23 2 17-11 34-29 35-15 1-28-10-31-25-2-13 6-29 23-33Z"
        fill="#EAF2B8"
      />
      <Circle cx="120" cy="86" r="7" fill="#24346F" />
      <Circle cx="95" cy="84" r="7" fill="#24346F" />
      <Circle cx="122" cy="86" r="3" fill="#FFFFFF" />
      <Path
        d="M99 92c8 0 13 5 13 11-7 1-12 0-18-4"
        stroke="#24346F"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Circle cx="81" cy="97" r="7" fill="#C3D97D" />
      <Path d="M94 78c-11 0-20 8-22 18" stroke="#24346F" strokeWidth="3" strokeLinecap="round" />
      <Path d="M131 75c8 0 15 6 17 14" stroke="#24346F" strokeWidth="3" strokeLinecap="round" />
      <Path d="M68 93 31 74" stroke="#24346F" strokeWidth="4" strokeLinecap="round" />
      <Path d="M31 74 10 97" stroke="#24346F" strokeWidth="4" strokeLinecap="round" />
      <Path d="M66 96 16 112" stroke="#24346F" strokeWidth="4" strokeLinecap="round" />
      <Path d="M161 155c20 12 38 18 56 17 8-1 15 5 18 12l1 3h-83l8-32Z" fill="#26386F" />
      <Path d="M70 171c14 12 28 19 41 19 9 0 16 8 16 17v2H66l4-38Z" fill="#26386F" />
      <Path
        d="M172 58c6-5 15-4 20 2 5 6 4 15-2 20-6 5-15 4-20-2-5-6-4-15 2-20Z"
        stroke="#24346F"
        strokeWidth="4"
      />
      <Path
        d="M181 51c-1 0-1 0 0 0 12 0 24 8 29 18"
        stroke="#24346F"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Svg>
  );
}
