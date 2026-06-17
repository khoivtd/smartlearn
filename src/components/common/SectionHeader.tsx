import React from 'react';
import { View } from 'react-native';
import { AppText } from '@/components/ui/AppText';
import { styles } from './SectionHeader.styles';

type SectionHeaderProps = {
  title: string;
  action?: string;
};

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText variant="title" weight="700">
        {title}
      </AppText>
      {action ? (
        <AppText variant="small" muted weight="600">
          {action}
        </AppText>
      ) : null}
    </View>
  );
}
