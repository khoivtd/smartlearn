import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

const styles = StyleSheet.create({
  stack: {
    gap: spacing.xl,
  },
  header: {
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  screenPadding: {
    paddingHorizontal: spacing.lg,
  },
});

export default styles;
