import React from 'react';
import { Text } from 'react-native';
import { LocalSvg } from 'react-native-svg/css';
import { Tabs } from 'expo-router';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';

export default function TabsLayout() {
  const { colors, spacing } = useAppTheme();
  const responsiveScale = useResponsiveScale();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveBackgroundColor: colors.tabBarActive,
        tabBarInactiveBackgroundColor: colors.tabBarInactive,
        tabBarStyle: {
          position: 'absolute',
          bottom: responsiveScale.vs(spacing.huge),
          height: responsiveScale.vs(spacing.bottomTabBarHeight),
          borderRadius: responsiveScale.s(spacing.bottomTabBarItenRadius),
          borderTopWidth: 0,
          marginTop: responsiveScale.vs(2),
          marginHorizontal: responsiveScale.s(70),
          backgroundColor: colors.tabBarBg,
        },
        tabBarItemStyle: {
          height: responsiveScale.vs(spacing.bottomTabBarItenSize),
          borderRadius: responsiveScale.s(spacing.bottomTabBarItenRadius),
          overflow: 'hidden',
          marginHorizontal: responsiveScale.s(spacing.xs),
          marginTop: responsiveScale.vs(5),
        },
        tabBarShowLabel: false,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
      })}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <LocalSvg
              asset={require('@assets/images/home-tab.svg')}
              width={responsiveScale.vs(spacing.xl)}
              height={responsiveScale.vs(spacing.xl)}
              style={{
                marginTop: responsiveScale.vs(8),
              }}
              fill={focused ? colors.white : colors.tabBarInactive}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: 'AI',
          tabBarIcon: ({ color, focused }) => (
            <LocalSvg
              asset={require('@assets/images/ai-tab.svg')}
              width={responsiveScale.vs(spacing.xl)}
              height={responsiveScale.vs(spacing.xl)}
              style={{
                marginTop: responsiveScale.vs(8),
              }}
              fill={focused ? colors.white : colors.tabBarInactive}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color, focused }) => (
            <LocalSvg
              asset={
                focused
                  ? require('@assets/images/analytics-tab-active.svg')
                  : require('@assets/images/analytics-tab-inActive.svg')
              }
              width={responsiveScale.vs(spacing.xl)}
              height={responsiveScale.vs(spacing.xl)}
              style={{
                marginTop: responsiveScale.vs(8),
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <LocalSvg
              asset={require('@assets/images/profile-tab.svg')}
              width={responsiveScale.vs(spacing.xl)}
              height={responsiveScale.vs(spacing.xl)}
              style={{
                marginTop: responsiveScale.vs(8),
              }}
              fill={focused ? colors.white : colors.tabBarInactive}
            />
          ),
        }}
      />
    </Tabs>
  );
}
