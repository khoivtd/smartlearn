import React from 'react';
import { Image } from 'react-native';
import avatar from '@assets/images/avatar.png';
import { styles } from './Avatar.styles';

type AvatarProps = {
  size?: number;
};

export function Avatar({ size = 40 }: AvatarProps) {
  return <Image source={avatar} style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]} />;
}
