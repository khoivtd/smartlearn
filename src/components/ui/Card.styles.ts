import { StyleSheet } from 'react-native';
import { radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.lg
  },
  elevated: {
    ...shadows.card
  }
});
