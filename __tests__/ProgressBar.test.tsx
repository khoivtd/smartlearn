import React from 'react';
import { render } from '@testing-library/react-native';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ThemeProvider } from '@/providers/ThemeProvider';

function TestWrapper({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

describe('ProgressBar', () => {
  it('renders without crashing', () => {
    const tree = render(<ProgressBar value={0.5} />, { wrapper: TestWrapper });
    expect(tree.toJSON()).toBeTruthy();
  });
});
