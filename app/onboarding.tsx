import React, { useCallback, useMemo } from 'react';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import { BackgroundCurve } from '@/components/onboarding/BackgroundCurve';
import { BrandLogo } from '@/components/onboarding/BrandLogo';
import { FeatureStack } from '@/components/onboarding/FeatureStack';
import { PersonalLearningCard } from '@/components/onboarding/PersonalLearningCard';
import { AuthButtons } from '@/components/onboarding/AuthButtons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { AppText } from '@/components/ui/AppText';

export default function OnboardingScreen() {
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);

  const insets = useSafeAreaInsets();
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const handleSignUp = useCallback(() => {
    completeOnboarding();
    router.replace('/(tabs)/home');
  }, [completeOnboarding]);

  const handleLogIn = useCallback(() => {
    completeOnboarding();
    router.replace('/(tabs)/home');
  }, [completeOnboarding]);

  return (
    <Screen scroll={false}>
      <View
        style={[
          styles.frame,
          {
            width: responsiveScale.frameWidth,
            height: responsiveScale.frameHeight,
            left: responsiveScale.frameLeft,
            top: responsiveScale.frameTop,
          },
        ]}
      >
        <BackgroundCurve width={responsiveScale.frameWidth} height={responsiveScale.frameHeight} />

        <View style={styles.logoWrap}>
          <BrandLogo size={responsiveScale.s(92)} />
        </View>

        <AppText style={styles.brandTitle}>SmartLearn</AppText>

        <FeatureStack scale={responsiveScale.scale} top={responsiveScale.s(226)} />
        <PersonalLearningCard scale={responsiveScale.scale} top={responsiveScale.s(354)} />

        <AuthButtons
          scale={responsiveScale.scale}
          bottomInset={Math.max(0, insets.bottom - responsiveScale.frameTop)}
          onSignUp={handleSignUp}
          onLogIn={handleLogIn}
        />
      </View>
    </Screen>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.white,
    },
    frame: {
      position: 'absolute',
      overflow: 'hidden',
      backgroundColor: colors.white,
    },
    logoWrap: {
      position: 'absolute',
      top: Math.round(84 * scale),
      alignSelf: 'center',
      width: Math.round(92 * scale),
      height: Math.round(92 * scale),
      alignItems: 'center',
      justifyContent: 'center',
    },
    brandTitle: {
      position: 'absolute',
      top: Math.round(188 * scale),
      alignSelf: 'center',
      color: colors.ink,
      fontFamily: typography.fontFamily.bold,
      fontSize: Math.round(24 * scale),
      lineHeight: Math.round(32 * scale),
      letterSpacing: -0.65,
    },
  });
