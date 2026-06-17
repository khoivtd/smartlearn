import { useContext } from 'react';
import { ThemeContext } from '@/providers/ThemeProvider';

export function useAppTheme() {
  return useContext(ThemeContext);
}
