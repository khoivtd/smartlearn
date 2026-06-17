import React from 'react';
import { View, ViewStyle } from 'react-native';
import { styles } from './DecorativeBlob.styles';

type DecorativeBlobProps = {
  color: string;
  size: number;
  style?: ViewStyle;
};

export function DecorativeBlob({ color, size, style }: DecorativeBlobProps) {
  return <View pointerEvents="none" style={[styles.blob, { backgroundColor: color, width: size, height: size }, style]} />;
}
