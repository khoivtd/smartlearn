import React from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { useAppTheme } from '@/hooks/useAppTheme';
import { styles } from './LessonActionBar.styles';

type LessonActionBarProps = {
  onPrimaryPress: () => void;
};

export function LessonActionBar({ onPrimaryPress }: LessonActionBarProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}> 
      <View>
        <AppText variant="caption" muted weight="600">
          Next task
        </AppText>
        <AppText weight="700">Practice round</AppText>
      </View>
      <Button title="Start" onPress={onPrimaryPress} style={styles.button} />
    </View>
  );
}
