import { useAppTheme } from '@/hooks/useAppTheme';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { Colors, Typography } from '@/theme';
import { ChartBarDatum } from '@/types/domain';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type ProgressChartProps = {
  data: ChartBarDatum[];
};

export function ProgressChart({ data }: ProgressChartProps) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>
        {data.map((item) => (
          <View key={item.label} style={styles.itemWrap}>
            {item.badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            ) : null}
            <View style={styles.barBase}>
              <View
                style={[
                  styles.bar,
                  { height: item.value * 4.2 },
                  item.highlighted ? styles.highlightedBar : styles.stripedBar,
                ]}
              >
                {!item.highlighted ? (
                  <View style={styles.stripesMask}>
                    {Array.from({ length: 12 }).map((_, index) => (
                      <View
                        key={`${item.label}-${index}`}
                        style={[styles.stripe, { left: index * 12 - 24 }]}
                      />
                    ))}
                  </View>
                ) : null}
              </View>
            </View>
            <Text style={styles.dayLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      marginTop: 26,
    },
    chartArea: {
      alignItems: 'flex-end',
      flexDirection: 'row',
      justifyContent: 'space-between',
      minHeight: 320,
    },
    itemWrap: {
      alignItems: 'center',
      flex: 1,
    },
    badge: {
      alignItems: 'center',
      backgroundColor: colors.badgeGrey,
      borderRadius: 100,
      height: 58,
      justifyContent: 'center',
      marginBottom: -10,
      width: 58,
      zIndex: 2,
    },
    badgeText: {
      color: colors.white,
      fontSize: 14,
      fontWeight: '700',
    },
    barBase: {
      alignItems: 'center',
      height: 272,
      justifyContent: 'flex-end',
      width: '100%',
    },
    bar: {
      borderRadius: 28,
      overflow: 'hidden',
      width: 48,
    },
    highlightedBar: {
      backgroundColor: colors.navy,
    },
    stripedBar: {
      backgroundColor: 'rgba(255,255,255,0.25)',
      borderColor: 'rgba(31,44,103,0.12)',
      borderWidth: 1,
    },
    stripesMask: {
      ...StyleSheet.absoluteFillObject,
      overflow: 'hidden',
    },
    stripe: {
      backgroundColor: colors.navy,
      height: '150%',
      opacity: 0.85,
      position: 'absolute',
      top: -16,
      transform: [{ rotate: '37deg' }],
      width: 2,
    },
    dayLabel: {
      color: colors.ink,
      fontSize: 17,
      fontWeight: '500',
      marginTop: 22,
    },
  });
