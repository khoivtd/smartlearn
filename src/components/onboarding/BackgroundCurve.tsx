import Svg, { Path } from 'react-native-svg';

import { useAppTheme } from '@/hooks/useAppTheme';

type BackgroundCurveProps = {
  width: number;
  height: number;
};

export function BackgroundCurve({ width, height }: BackgroundCurveProps) {
  const { colors } = useAppTheme();

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 393 852"
      pointerEvents="none"
      style={{ position: 'absolute' }}
    >
      <Path
        d="M77 294C58 183 145 122 242 106c66-11 119 0 181 12"
        stroke={colors.softGray}
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
        opacity={0.66}
      />
      <Path
        d="M259 109c35-14 86-22 145-12"
        stroke={colors.softGray}
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
        opacity={0.35}
      />
    </Svg>
  );
}
