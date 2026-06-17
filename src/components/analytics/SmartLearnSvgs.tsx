import { useAppTheme } from '@/hooks/useAppTheme';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type IconProps = {
  size?: number;
  color?: string;
};

export function BellIcon({ size = 30 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 20c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2Zm6-4V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z"
        stroke={colors.navy}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 18 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d="m5 7.5 5 5 5-5"
        stroke={colors.navy}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HomeIcon({ size = 28 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 11.5 12 5l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-7.5Z"
        stroke={colors.navy}
        strokeWidth={1.9}
        strokeLinejoin="round"
      />
      <Path
        d="M9 16.5c1 .6 5 .6 6 0"
        stroke={colors.navy}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function LearnIcon({ size = 28 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="4" y="4" width="16" height="16" rx="2.8" stroke={colors.navy} strokeWidth={1.9} />
      <Path
        d="M8 8.5h8M8 12h8M8 15.5h5"
        stroke={colors.navy}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <Rect
        x="13.5"
        y="6.5"
        width="5"
        height="5"
        rx="1.2"
        fill="none"
        stroke={colors.navy}
        strokeWidth={1.6}
      />
      <Path d="M15.4 9h1.2" stroke={colors.navy} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

export function AnalyticsIcon({ size = 28 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="5" y="11" width="3.2" height="8" rx="1.6" fill={colors.navy} />
      <Rect x="10.4" y="7.5" width="3.2" height="11.5" rx="1.6" fill={colors.navy} />
      <Rect x="15.8" y="4.5" width="3.2" height="14.5" rx="1.6" fill={colors.navy} />
    </Svg>
  );
}

export function ProfileIcon({ size = 28 }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="3.5" stroke={colors.navy} strokeWidth={1.9} />
      <Path
        d="M5 19c1.3-3.2 3.7-4.8 7-4.8 3.3 0 5.7 1.6 7 4.8"
        stroke={colors.navy}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BotIcon({ size = 30 }: IconProps) {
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

export function FlameIcon({ size = 36 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Path
        d="M23.9 6.5c1.2 4.1-.9 6.8-3.8 8.9 0-3.1-1.2-5-3.8-7-1.1 4.2-5.7 6.8-5.7 12 0 5.4 4.3 9.7 9.7 9.7 5.4 0 9.7-4.3 9.7-9.7 0-3.1-1.5-6-4-8.1-.6 1.6-1.4 2.8-3 4 .6-3.5.6-5.9.9-9.8Z"
        fill="#F87023"
      />
      <Path
        d="M18.9 18.7c-.7 2.8-3.2 4-3.2 7 0 2.8 2.3 5 5.1 5 2.8 0 5.1-2.2 5.1-5 0-1.9-.9-3.7-2.6-4.9-.3.9-.9 1.7-1.9 2.5.2-2 .3-3.4.2-5.6-1 1.2-1.8 2.1-2.7 3Z"
        fill="#FFD34F"
      />
    </Svg>
  );
}
