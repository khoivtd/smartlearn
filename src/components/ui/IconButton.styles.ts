import { StyleSheet } from 'react-native';
import { radius, shadows } from '@/theme';

export const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.soft
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.96 }]
  }
});
