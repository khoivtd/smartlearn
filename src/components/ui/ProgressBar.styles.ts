import { StyleSheet } from 'react-native';
import { radius } from '@/theme';

export const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
    borderRadius: radius.pill
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill
  }
});
