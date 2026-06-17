import React, { PropsWithChildren } from 'react';
import { Text, TextProps } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './AppText.styles';
import { fontSize, lineHeight } from '@/theme/typography';

type Variant = 'display' | 'titleLarge' | 'title' | 'bodyLarge' | 'body' | 'small' | 'caption';

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: Variant;
    muted?: boolean;
    center?: boolean;
    weight?: '400' | '500' | '600' | '700';
  }
>;

const variantStyle = {
  display: { fontSize: fontSize.display, lineHeight: lineHeight.display },
  titleLarge: { fontSize: fontSize.titleLarge, lineHeight: lineHeight.titleLarge },
  title: { fontSize: fontSize.title, lineHeight: lineHeight.title },
  bodyLarge: { fontSize: fontSize.bodyLarge, lineHeight: lineHeight.bodyLarge },
  body: { fontSize: fontSize.body, lineHeight: lineHeight.body },
  small: { fontSize: fontSize.small, lineHeight: lineHeight.small },
  caption: { fontSize: fontSize.caption, lineHeight: lineHeight.caption },
};

export function AppText({
  variant = 'body',
  muted,
  center,
  weight = '400',
  style,
  children,
  ...props
}: AppTextProps) {
  const { colors } = useAppTheme();

  return (
    <Text
      {...props}
      style={[
        styles.base,
        variantStyle[variant],
        { color: muted ? colors.inkMuted : colors.ink, fontWeight: weight },
        center && styles.center,
        style,
      ]}
    >
      {children}
    </Text>
  );
}
