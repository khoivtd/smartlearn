import { StyleSheet } from 'react-native';
import { radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.xl,
    borderRadius: radius.xl,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shadows.card
  },
  button: {
    height: 46,
    minWidth: 116
  }
});
