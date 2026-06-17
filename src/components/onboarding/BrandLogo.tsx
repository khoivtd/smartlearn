import { useAppTheme } from '@/hooks/useAppTheme';
import Svg, { Circle, Line, Path } from 'react-native-svg';

type BrandLogoProps = {
  size: number;
};

export function BrandLogo({ size }: BrandLogoProps) {
  const { colors } = useAppTheme();

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 92 92"
      accessibilityRole="image"
      accessibilityLabel="SmartLearn book logo"
    >
      <Circle
        cx="46"
        cy="46"
        r="42"
        fill={colors.white}
        stroke={colors.softGray}
        strokeWidth="10"
      />
      <Circle cx="46" cy="46" r="29" fill="#F8FBFF" />

      <Path
        d="M25 33.2c8-2.4 14.3-1.5 20 2.9v27.2c-5.9-4.1-12.3-5.5-20-3.2V33.2Z"
        fill="#EAF8FF"
        stroke="#2887C9"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <Path
        d="M67 33.2c-8-2.4-14.3-1.5-20 2.9v27.2c5.9-4.1 12.3-5.5 20-3.2V33.2Z"
        fill="#EAF8FF"
        stroke="#2887C9"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <Line
        x1="46"
        y1="36"
        x2="46"
        y2="64"
        stroke="#2887C9"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[39, 45, 51, 57].map((y) => (
        <Path
          key={`left-${y}`}
          d={`M30 ${y}c4.1-.9 8.2-.5 12 1`}
          stroke="#8DA4AE"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      ))}
      {[39, 45, 51, 57].map((y) => (
        <Path
          key={`right-${y}`}
          d={`M50 ${y}c4.4-1.5 8.6-1.4 12.7-.1`}
          stroke="#8DA4AE"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      ))}
    </Svg>
  );
}
