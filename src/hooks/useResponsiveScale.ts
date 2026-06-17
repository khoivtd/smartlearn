import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

const DESIGN_WIDTH = 393;
const DESIGN_HEIGHT = 852;

export function useResponsiveScale() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const horizontalRatio = width / DESIGN_WIDTH;
    const verticalRatio = height / DESIGN_HEIGHT;
    const ratio = Math.min(horizontalRatio, verticalRatio);
    const moderate = (value: number, factor = 0.5) => value + (value * ratio - value) * factor;
    const scale = moderate(ratio, 0.5);
    const frameWidth = Math.round(DESIGN_WIDTH * scale);
    const frameHeight = Math.round(DESIGN_HEIGHT * scale);

    return {
      screenWidth: width,
      screenHeight: height,
      frameWidth,
      frameHeight,
      frameLeft: Math.max(0, (width - frameWidth) / 2),
      frameTop: Math.max(0, (height - frameHeight) / 2),
      scale,
      s: (value: number) => Math.round(value * horizontalRatio),
      vs: (value: number) => Math.round(value * verticalRatio),
      ms: (value: number, factor?: number) => Math.round(moderate(value, factor)),
    };
  }, [height, width]);
}
