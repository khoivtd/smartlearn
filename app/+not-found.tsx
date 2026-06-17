import React from 'react';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import styles from './not-found.styles';

export default function NotFoundScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <AppText variant="titleLarge" weight="700" center>
          Page not found
        </AppText>
        <AppText muted center>
          This route does not exist in SmartLearn.
        </AppText>
        <Button title="Back home" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </Screen>
  );
}
