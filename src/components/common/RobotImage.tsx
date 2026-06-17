import React from 'react';
import { Image, ImageStyle } from 'react-native';
import robot from '@assets/images/robot.png';
import { styles } from './RobotImage.styles';

type RobotImageProps = {
  size?: number;
  large?: boolean;
  style?: ImageStyle;
};

export function RobotImage({ size = 112, large, style }: RobotImageProps) {
  return (
    <Image
      source={robot}
      resizeMode="contain"
      style={[styles.image, { width: size, height: size }, style]}
    />
  );
}
