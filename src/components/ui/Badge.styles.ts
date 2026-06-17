import { StyleSheet } from 'react-native';
import { radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  }
});
