import React from 'react';
import { Redirect } from 'expo-router';
import { useOnboardingStore } from '@/store/useOnboardingStore';

export default function IndexRoute() {
  const hasCompletedOnboarding = useOnboardingStore((state) => state.hasCompletedOnboarding);

  return <Redirect href={hasCompletedOnboarding ? '/(tabs)/home' : '/onboarding'} />;
}
