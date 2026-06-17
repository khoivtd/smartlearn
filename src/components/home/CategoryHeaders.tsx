import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { LettersIcon, PaletteIcon } from './SmartLearnSvgs';
import { categories } from '@/data/categories';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useMemo } from 'react';
import { Spacing, spacing } from '@/theme/spacing';
import { Colors, Typography } from '@/theme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';

export function CategoryHeaders() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, spacing, typography),
    [colors, spacing, typography, responsiveScale.scale],
  );

  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(category) => category.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item: category }) => {
        const selected = category.id === 'all';

        return (
          <Pressable
            key={category.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={`${category.title} category, ${category.count} lessons`}
            style={({ pressed }) => [
              styles.categoryItem,
              selected ? styles.selectedCategory : styles.defaultCategory,
              pressed && styles.pressed,
            ]}
          >
            {category.emoji === 'Aa' ? <LettersIcon size={30} /> : null}
            {category.emoji === 'colors' ? <PaletteIcon size={30} /> : null}
            <Text style={[styles.label, selected ? styles.selectedLabel : styles.defaultLabel]}>
              {category.title}
            </Text>
            <View
              style={[
                styles.countBadge,
                selected ? styles.selectedCountBadge : styles.defaultCountBadge,
              ]}
            >
              <Text
                style={[
                  styles.countText,
                  selected ? styles.selectedCountText : styles.defaultCountText,
                ]}
              >
                {category.count}
              </Text>
            </View>
          </Pressable>
        );
      }}
    />
  );
}

const createStyles = (scale: number, colors: Colors, spacing: Spacing, typography: Typography) =>
  StyleSheet.create({
    list: {
      gap: 8,
      paddingRight: 16,
    },
    categoryItem: {
      alignItems: 'center',
      borderRadius: spacing.xl,
      flexDirection: 'row',
      height: 45,
      paddingLeft: 17,
      paddingRight: 6,
    },
    selectedCategory: {
      backgroundColor: colors.navy,
    },
    defaultCategory: {
      backgroundColor: colors.white,
      borderColor: colors.chipBorder,
      borderWidth: 1,
    },
    label: {
      fontSize: 15,
      fontWeight: '700',
      letterSpacing: -0.3,
      marginLeft: 10,
    },
    selectedLabel: {
      color: colors.white,
      marginLeft: 0,
    },
    defaultLabel: {
      color: colors.ink,
    },
    countBadge: {
      alignItems: 'center',
      borderRadius: 23,
      height: 40,
      justifyContent: 'center',
      marginLeft: 12,
      minWidth: 40,
      paddingHorizontal: 12,
    },
    selectedCountBadge: {
      backgroundColor: colors.white,
    },
    defaultCountBadge: {
      backgroundColor: colors.softWhite,
    },
    countText: {
      fontSize: 14,
      fontWeight: '700',
      letterSpacing: -0.25,
    },
    selectedCountText: {
      color: colors.ink,
    },
    defaultCountText: {
      color: '#6F8884',
    },
    pressed: {
      opacity: 0.8,
      transform: [{ scale: 0.98 }],
    },
  });
