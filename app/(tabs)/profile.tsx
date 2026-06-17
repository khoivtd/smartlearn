import React from 'react';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Avatar } from '@/components/common/Avatar';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import { useLessonStore } from '@/store/useLessonStore';
import styles from 'app/profile/profile.styles';

export default function ProfileScreen() {
  const resetOnboarding = useOnboardingStore((state) => state.resetOnboarding);
  const resetProgress = useLessonStore((state) => state.resetProgress);

  return (
    <Screen scroll>
      <View style={styles.stack}>
        <View style={styles.profileTop}>
          <Avatar size={86} />
          <AppText variant="titleLarge" weight="700">
            James Vu
          </AppText>
        </View>

        <Button
          title="Reset demo data"
          variant="secondary"
          onPress={() => {
            resetProgress();
            resetOnboarding();
            router.replace('/onboarding');
          }}
        />
      </View>
    </Screen>
  );
}
