import { useAppTheme } from '@/hooks/useAppTheme';
import type { SvgProps } from 'react-native-svg';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

type IconProps = SvgProps & {
  size?: number;
};

export function AvatarIllustration({ size = 50, ...props }: IconProps) {
  const { colors, typography } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none" {...props}>
      <Circle cx="32" cy="32" r="32" fill="#23B7BE" />
      <Path d="M15 59c2.9-10.4 10.2-15.5 17.2-15.5 7.7 0 14.1 5.3 16.9 15.5H15Z" fill="#113466" />
      <Path d="M23.6 49.5c4.8 3.2 11.5 3.4 16.7.1v9.8H23.6v-9.9Z" fill="#0E274D" />
      <Path d="M25.4 36.6h13.2v10.1c-3.6 3.2-9.3 3.1-13.2-.1v-10Z" fill="#F2B27C" />
      <Path
        d="M44.2 26.9c0 9.6-5.5 16.7-12.3 16.7-6.9 0-12.4-7.1-12.4-16.7 0-8 5.4-13.7 12.4-13.7 7 0 12.3 5.7 12.3 13.7Z"
        fill="#F9C38F"
      />
      <Path
        d="M18.5 27.2c4.2-1.1 9.5-4.4 11.4-9.5 4.5 3.3 9.9 4.5 15.1 4.4C43.9 10.6 35.3 7 27.6 9.8c-6.8 2.6-10.8 8.6-9.1 17.4Z"
        fill="#14244A"
      />
      <Path
        d="M23.7 18.9c6.2-8.7 18.2-8.2 22.2 2.7-7.4-.7-14-3.1-18.4-8.1-1.2 2.1-2.4 3.8-3.8 5.4Z"
        fill="#0A1630"
      />
      <Circle cx="26.8" cy="30.5" r="1.5" fill="#0E172F" />
      <Circle cx="37.1" cy="30.5" r="1.5" fill="#0E172F" />
      <Path
        d="M27.9 37.2c2.4 2.2 5.6 2.2 8.1 0"
        stroke="#513120"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Path
        d="M31.8 30.4l-.8 4.3 2.4-.2"
        stroke="#8E5A3C"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M19.2 47.4c8.5 6.2 17.2 6.2 25.5.1"
        stroke="#2D5D9C"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function UKFlagIcon({ size = 28, ...props }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none" {...props}>
      <Circle cx="18" cy="18" r="18" fill="#F5F5F5" />
      <Path d="M3.6 8.2 14 16.1H3.1V19.9H14L3.6 27.8a18 18 0 0 1 0-19.6Z" fill="#0A56A7" />
      <Path d="M32.4 8.2 22 16.1h10.9v3.8H22l10.4 7.9a18 18 0 0 0 0-19.6Z" fill="#0A56A7" />
      <Path d="M8.2 3.6 16.1 14V3.1h3.8V14l7.9-10.4a18 18 0 0 0-19.6 0Z" fill="#0A56A7" />
      <Path d="M8.2 32.4 16.1 22V32.9h3.8V22l7.9 10.4a18 18 0 0 1-19.6 0Z" fill="#0A56A7" />
      <Path
        d="m2.7 10.5 8 5.6H8.2l-6.3-4.4c.2-.4.5-.8.8-1.2Zm30.6 0-8 5.6h2.5l6.3-4.4-.8-1.2ZM1.9 24.3l6.4-4.4h2.4l-8 5.6-.8-1.2Zm32.2 0-6.4-4.4h-2.4l8 5.6.8-1.2Z"
        fill="#E32736"
      />
      <Path d="M15.3 3.2h5.4v11.7h12.1v6.2H20.7v11.7h-5.4V21.1H3.2v-6.2h12.1V3.2Z" fill="#F7F7F7" />
      <Path d="M16.5 3h3v13.4h13.3v3.2H19.5V33h-3V19.6H3.2v-3.2h13.3V3Z" fill="#E32736" />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 16, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...props}>
      <Path
        d="m4 6 4 4 4-4"
        stroke={colors.navy}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BellIcon({ size = 32, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none" {...props}>
      <Path
        d="M12.6 27.2h14.8c1.8 0 2.8-2.1 1.7-3.5l-1.4-1.8v-5.2c0-4.2-3-7.7-7.1-8.4V6.9a1.9 1.9 0 1 0-3.8 0v1.4a8.5 8.5 0 0 0-7.1 8.4v5.2l-1.4 1.8c-1.1 1.4-.1 3.5 1.7 3.5Z"
        stroke={colors.navy}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16.3 30.4c.9 1.7 2.3 2.6 4 2.6 1.6 0 3-.9 3.8-2.6"
        stroke={colors.navy}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <Circle cx="29.4" cy="8.2" r="5.1" fill="#FA3154" />
    </Svg>
  );
}

export function BookIcon({ size = 18, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M4 5.3c0-.9.7-1.5 1.6-1.3 2.4.4 4.5 1.2 6.4 2.5v13.2c-1.9-1.2-4-2-6.4-2.4-.9-.1-1.6.5-1.6 1.3V5.3Z"
        stroke={colors.slate}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <Path
        d="M20 5.3c0-.9-.7-1.5-1.6-1.3-2.4.4-4.5 1.2-6.4 2.5v13.2c1.9-1.2 4-2 6.4-2.4.9-.1 1.6.5 1.6 1.3V5.3Z"
        stroke={colors.slate}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ClockIcon({ size = 18, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      <Circle cx="12" cy="12" r="8.8" stroke={colors.slate} strokeWidth="2.2" />
      <Path
        d="M12 7.8v4.6l3.2 1.9"
        stroke={colors.slate}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PlayTriangleIcon({ size = 22, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M8 5.8v12.4c0 1.1 1.2 1.8 2.2 1.2l9.3-6.2c.9-.6.9-1.9 0-2.5l-9.3-6.2C9.2 3.9 8 4.6 8 5.8Z"
        fill={colors.navy}
      />
    </Svg>
  );
}

export function PaletteIcon({ size = 29, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none" {...props}>
      <Path
        d="M18 5.2c-7 0-12.8 4.9-12.8 11.8 0 6.5 4.6 11.9 11.2 12.6 1.3.1 2.2-1 2-2.2-.2-1.6.9-2.9 2.5-2.9h2.4c4.5 0 7.5-3.4 7.5-7.9 0-6.7-5.8-11.4-12.8-11.4Z"
        stroke={colors.navy}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <Circle cx="12.7" cy="15.5" r="2" fill={colors.navy} />
      <Circle cx="18.3" cy="11.8" r="2" fill={colors.navy} />
      <Circle cx="23.9" cy="15.8" r="2" fill={colors.navy} />
      <Circle cx="15.1" cy="21.6" r="2" fill={colors.navy} />
    </Svg>
  );
}

export function LettersIcon({ size = 30, ...props }: IconProps) {
  const { colors } = useAppTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 42 42" fill="none" {...props}>
      <Path
        d="M7.5 29 17.2 8.3 27 29"
        stroke={colors.navy}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M11.4 21.2h11.5" stroke={colors.navy} strokeWidth="4" strokeLinecap="round" />
      <Path
        d="M26.7 17.5c1.8-1.4 5.8-1.6 7.4.9 1.1 1.8.3 3.7-1.5 4.4 2.1.6 3.2 2 2.6 4-.8 2.8-5.5 3-8.7 1.8"
        stroke={colors.navy}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HomeNavIcon({
  size = 27,
  active = false,
  ...props
}: IconProps & { active?: boolean }) {
  const { colors } = useAppTheme();
  const color = active ? colors.white : '#0F1835';

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
      <Path d="M6.8 15.1 16 7.4l9.2 7.7v8.8a3 3 0 0 1-3 3H9.8a3 3 0 0 1-3-3v-8.8Z" fill={color} />
      <Path
        d="M12.1 22.2c2.4 1.6 5.5 1.6 7.8 0"
        stroke={active ? colors.navy : colors.white}
        strokeWidth="2"
        strokeLinecap="round"
        opacity={active ? 1 : 0.9}
      />
    </Svg>
  );
}

export function AiNavIcon({ size = 29, color = '#0F1835', ...props }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34" fill="none" {...props}>
      <Rect x="5" y="4" width="24" height="27" rx="4" stroke={color} strokeWidth="2.9" />
      <Path d="M9.5 10h9.2M9.5 24.5h15" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <Path
        d="M11 19 14.5 12 18 19"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M12.2 16.6h4.7M22.5 12v7" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </Svg>
  );
}

export function ChartNavIcon({ size = 29, color = '#0F1835', ...props }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34" fill="none" {...props}>
      <Rect x="6" y="5" width="22" height="24" rx="5" stroke={color} strokeWidth="2.8" />
      <Path
        d="M12 23v-6M17 23V12M22 23v-9"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ProfileNavIcon({ size = 29, color = '#0F1835', ...props }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34" fill="none" {...props}>
      <Circle cx="17" cy="12" r="5.4" stroke={color} strokeWidth="2.8" />
      <Path
        d="M7.5 28c1.4-5.8 5-8.6 9.5-8.6s8.1 2.8 9.5 8.6"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function RobotBuddyIcon({ size = 56, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none" {...props}>
      <Circle cx="32" cy="32" r="31" fill={colors.navyMuted} />
      <Path d="M18 32c-5 2.4-7.7 7.1-7 13.2.3 2.3 2.4 3.8 4.6 3.2l5.7-1.5L18 32Z" fill="#E4ECF3" />
      <Path d="M46 32c5 2.4 7.7 7.1 7 13.2-.3 2.3-2.4 3.8-4.6 3.2l-5.7-1.5L46 32Z" fill="#E4ECF3" />
      <Rect
        x="19"
        y="21"
        width="26"
        height="20"
        rx="8"
        fill="#ECF5F8"
        stroke={colors.line}
        strokeWidth="2"
      />
      <Rect x="22.5" y="24.5" width="19" height="8.5" rx="4" fill="#26365F" />
      <Circle cx="28" cy="29" r="2" fill="#54EFF1" />
      <Circle cx="36" cy="29" r="2" fill="#54EFF1" />
      <Path d="M28 37c2.6 1.6 5.2 1.6 8 0" stroke="#7FA4AC" strokeWidth="2" strokeLinecap="round" />
      <Path d="M32 16v-5" stroke={colors.line} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="32" cy="9" r="2.6" fill={colors.tealSoft} />
      <Path
        d="M22 43c4.9 3.4 14.9 3.4 20 0v9.4c-4.8 3.3-15.2 3.3-20 0V43Z"
        fill="#EDF7FA"
        stroke={colors.line}
        strokeWidth="2"
      />
      <Path d="M26 47h12" stroke="#9DC1CB" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function SparkleIcon({ size = 16, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        d="M10 1.8 11.8 8l6.3 2-6.3 1.8L10 18l-1.8-6.2L1.9 10l6.3-2L10 1.8Z"
        fill={colors.navyMuted}
      />
    </Svg>
  );
}

export function BulbIcon({ size = 40, ...props }: IconProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
      <Circle cx="28" cy="18" r="12.5" fill={colors.yellow} />
      <Path
        d="M24 31.2h9.5M24.9 35h7.6M26 38.5h5.3"
        stroke={colors.line}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Path
        d="M28.5 30.8c0-5.8 6.2-6.6 6.2-12.7 0-3.5-2.4-6.5-6.5-6.5-3.6 0-6.3 2.4-6.3 5.9"
        stroke={colors.line}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <Path
        d="m17.2 33.6-6.2 4.1M15.5 29.8 9 31.4M19.7 36.7 16.8 43"
        stroke={colors.line}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M14.4 34.1c-2.4 1.1-3.1 3.6-1.7 5.7 2.8-.5 4.7-2.1 5.1-5l-3.4-.7Z"
        fill="#F5F5F5"
        stroke={colors.line}
        strokeWidth="1.8"
      />
      <Path
        d="M18.8 9.2c-.8.8-1.5 1.8-2 2.9"
        stroke="#FFE264"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function GirlPencilIllustration({ width = 126, height = 126, ...props }: SvgProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={width} height={height} viewBox="0 0 170 170" fill="none" {...props}>
      <Path
        d="M107 5c-16 3-22 19-21 36 1 23 23 44 48 37 24-7 28-41 11-59-9-10-20-17-38-14Z"
        fill={colors.navyMuted}
      />
      <Path
        d="M82 42c3-19 18-31 38-29 13 1 25 8 34 19-16 4-24 1-34-7-9 8-18 13-38 17Z"
        fill={colors.navyMuted}
      />
      <Path
        d="M87 50c-6 7-6 17-2 25 6 13 18 17 31 12 12-5 18-17 14-30-4-12-18-22-31-19-5 1-9 5-12 12Z"
        fill="#D7E9F6"
        stroke={colors.line}
        strokeWidth="4"
      />
      <Circle cx="100" cy="64" r="3" fill={colors.line} />
      <Circle cx="121" cy="59" r="3" fill={colors.line} />
      <Path d="M110 63c1 5 1 9-1 13" stroke={colors.line} strokeWidth="3" strokeLinecap="round" />
      <Path d="M101 79c6 5 14 4 19-2" stroke={colors.line} strokeWidth="4" strokeLinecap="round" />
      <Path
        d="M58 83c12-3 27 2 39 14l20-13c13 19 8 40-2 60H75c-18-17-26-38-17-61Z"
        fill="#56B5E9"
        stroke={colors.line}
        strokeWidth="4"
      />
      <Path
        d="M63 97c15 14 35 24 56 29"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Path d="M56 84 33 27l13-5 25 55-15 7Z" fill="#FFFFFF" stroke={colors.line} strokeWidth="4" />
      <Path
        d="M37 36c8 2 13 0 18-5M42 49c8 1 13 0 18-5M47 62c8 1 13-1 18-5"
        stroke={colors.line}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Path d="m33 27-5-15 18 10-13 5Z" fill="#F4D9C9" stroke={colors.line} strokeWidth="4" />
      <Path d="m28 12-2-7 7 4-5 3Z" fill={colors.line} />
      <Path
        d="M123 89c13 12 22 28 28 47"
        stroke={colors.line}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Path d="M151 136c5 4 7 8 7 13" stroke={colors.line} strokeWidth="6" strokeLinecap="round" />
      <Path
        d="M114 121c16 12 28 24 40 40"
        stroke={colors.line}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Path d="M154 161c7 0 12-2 16-6" stroke={colors.line} strokeWidth="5" strokeLinecap="round" />
      <Path
        d="M70 143c-8 9-17 15-29 19"
        stroke={colors.line}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Path d="M41 162c-6-2-10-1-14 1" stroke={colors.line} strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}

export function ColorLessonIllustration({ width = 230, height = 206, ...props }: SvgProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={width} height={height} viewBox="0 0 290 246" fill="none" {...props}>
      <Path
        d="M94 134c1-21 15-36 35-38 19-2 36 13 39 34 4 29-14 56-39 57-23 2-37-20-35-53Z"
        fill="#F5D8FF"
      />
      <Path
        d="M48 128c-6 3-12 9-13 18-2 22 22 43 47 35 26-8 27-45 6-55-12-6-26-4-40 2Z"
        fill="#E9C6FF"
      />
      <Path d="M55 129c9-17 31-22 48-6 11 10 15 25 10 41-22-9-37-21-58-35Z" fill="#E8BAFF" />
      <Path
        d="M83 160c-13 15-29 21-49 18"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Circle cx="69" cy="151" r="28" fill="#F9DDFF" stroke={colors.line} strokeWidth="4" />
      <Path d="M52 141c8-3 19-1 30 7" stroke={colors.line} strokeWidth="4" strokeLinecap="round" />
      <Path d="M61 158c8 5 17 7 26 5" stroke={colors.line} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="58" cy="146" r="3" fill={colors.line} />
      <Circle cx="78" cy="151" r="3" fill={colors.line} />
      <Path
        d="M105 173c-23 6-43 12-58 29"
        stroke={colors.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <Path
        d="M66 189c-9 7-14 15-17 25"
        stroke={colors.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <Path
        d="M109 145c-17 0-32-1-45-7l-11 28c15 9 37 10 58 7l-2-28Z"
        fill="#A667E8"
        stroke={colors.line}
        strokeWidth="4"
      />
      <Path
        d="M124 113c16-5 43-3 60 10l-13 78H106l-7-67c7-10 15-17 25-21Z"
        fill="#F4E4FF"
        stroke={colors.line}
        strokeWidth="4"
      />
      <Path
        d="M111 142c18-12 42-17 70-13"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Path d="M178 70c10-30 50-32 65-4 17 32-9 64-40 57-22-5-32-29-25-53Z" fill="#F4D9FF" />
      <Path
        d="M185 111c19 22 49 24 71 10l7 92H176l9-102Z"
        fill="#FFFFFF"
        stroke={colors.line}
        strokeWidth="4"
      />
      <Path d="M206 120v60l20-14 19 13v-59" fill={colors.coral} />
      <Path
        d="M206 120v60l20-14 19 13v-59"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <Circle cx="210" cy="77" r="27" fill="#F9DDFF" stroke={colors.line} strokeWidth="4" />
      <Path
        d="M186 79c9-23 32-31 57-15 12 8 18 22 15 37-22-4-40-11-57-24-4 4-9 5-15 2Z"
        fill="#0B0E25"
      />
      <Circle cx="202" cy="85" r="3" fill={colors.line} />
      <Circle cx="222" cy="86" r="3" fill={colors.line} />
      <Path d="M214 89c0 4 1 7 4 9" stroke={colors.line} strokeWidth="3" strokeLinecap="round" />
      <Path d="M202 102c7 6 17 5 24-1" stroke={colors.line} strokeWidth="4" strokeLinecap="round" />
      <Path
        d="M189 124c-10 6-18 15-24 29"
        stroke={colors.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <Path
        d="M254 124c10 7 16 17 19 30"
        stroke={colors.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <Path
        d="M160 153c-12-8-26-13-42-15"
        stroke={colors.line}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <Path
        d="M121 138 77 126l-27 31 45 19 26-38Z"
        fill="#F4E4FF"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <Path
        d="M87 143c-10 4-16 12-17 25"
        stroke={colors.line}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Path d="M126 180H258v32H126z" fill="#0B0E25" />
    </Svg>
  );
}

export function LettersLessonIllustration({ width = 180, height = 210, ...props }: SvgProps) {
  const { colors } = useAppTheme();

  return (
    <Svg width={width} height={height} viewBox="0 0 210 250" fill="none" {...props}>
      <Path
        d="M128 23c34 8 53 34 57 71 5 46-16 82-55 94-40 13-87-12-94-61-8-52 35-116 92-104Z"
        fill="#E8F7A8"
        opacity="0.85"
      />
      <Path
        d="M36 158c15-26 52-31 84-22 29 8 55 29 57 61 3 38-35 57-72 45-39-12-93-42-69-84Z"
        fill="#F2FBD0"
        opacity="0.9"
      />
      <Path
        d="M61 49 143 25l34 118-82 24L61 49Z"
        fill="#F7F8CE"
        stroke={colors.line}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <Path d="M86 69c16-8 38-9 53 1" stroke={colors.line} strokeWidth="5" strokeLinecap="round" />
      <Path d="M91 96h32M97 122h39" stroke={colors.line} strokeWidth="5" strokeLinecap="round" />
      <Path
        d="M79 169c9 14 24 20 43 18"
        stroke={colors.line}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Path
        d="M56 199c19 16 46 21 78 15"
        stroke={colors.line}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Path
        d="M38 122 63 81l28 70-53-29Z"
        fill="#FFFFFF"
        stroke={colors.line}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <Path d="M52 116 64 97l12 32-24-13Z" fill="#BCE866" />
      <Path d="M100 79 118 121" stroke={colors.line} strokeWidth="7" strokeLinecap="round" />
      <Path d="M97 111c14 3 27 1 39-6" stroke={colors.line} strokeWidth="7" strokeLinecap="round" />
    </Svg>
  );
}
