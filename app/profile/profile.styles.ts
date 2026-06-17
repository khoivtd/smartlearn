import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

const styles = StyleSheet.create({
  stack: {
    gap: spacing.xl,
    paddingTop: spacing.md,
  },
  profileTop: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default styles;
