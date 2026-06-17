import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { CheckIcon } from '@/components/lesson/SmartLearnSvgs';
import { LessonStepCard } from '@/components/lesson/LessonStepCard';
import { LessonStep } from '@/types/domain';
import { useMemo } from 'react';
import { useResponsiveScale } from '@/hooks/useResponsiveScale';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { lessonRepository } from '@/services/repositories/lessonRepository';
import { AppText } from '../ui/AppText';

function TimelineNode({ item, isLast }: { item: LessonStep; isLast: boolean }) {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const done = item.status === 'done';
  const current = item.status === 'current';
  const disabled = item.status === 'disabled';

  return (
    <View style={styles.nodeColumn}>
      <View
        style={[
          styles.nodeOuter,
          done && styles.doneOuter,
          current && styles.currentOuter,
          disabled && styles.disabledOuter,
        ]}
      >
        <View
          style={[
            styles.nodeInner,
            done && styles.doneInner,
            current && styles.currentInner,
            disabled && styles.disabledInner,
          ]}
        >
          {done ? (
            <CheckIcon size={22} />
          ) : (
            <Text style={[styles.nodeLabel, disabled && styles.disabledNodeLabel]}>
              {item.order}
            </Text>
          )}
        </View>
      </View>
      {!isLast ? (
        <View
          style={[
            styles.connector,
            (done || current) && styles.activeConnector,
            disabled && styles.disabledConnector,
          ]}
        />
      ) : null}
    </View>
  );
}

export function LessonTimeline() {
  const responsiveScale = useResponsiveScale();
  const { colors, typography } = useAppTheme();

  const styles = useMemo(
    () => createStyles(responsiveScale.scale, colors, typography),
    [colors, typography, responsiveScale.scale],
  );

  const params = useLocalSearchParams<{ id: string }>();
  const lessonQuery = useQuery({
    queryKey: ['lesson', params.id],
    queryFn: () => lessonRepository.getLessonById(params.id ?? ''),
  });

  if (lessonQuery.isLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  if (!lessonQuery.data) {
    return (
      <Screen>
        <View style={styles.center}>
          <AppText variant="title" weight="700">
            Lesson not found
          </AppText>
        </View>
      </Screen>
    );
  }

  const lesson = lessonQuery.data;

  return (
    <View style={styles.container}>
      {lesson.steps.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <TimelineNode item={item} isLast={index === lesson.steps.length - 1} />
          <View style={styles.cardWrap}>
            <LessonStepCard item={item} />
          </View>
        </View>
      ))}
    </View>
  );
}

const createStyles = (scale: number, colors: Colors, typography: Typography) =>
  StyleSheet.create({
    container: {
      marginTop: 22,
      paddingHorizontal: 16,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    nodeColumn: {
      alignItems: 'center',
      width: 58,
    },
    nodeOuter: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderColor: '#E6E6E6',
      borderRadius: 29,
      borderWidth: 6,
      height: 58,
      justifyContent: 'center',
      width: 58,
    },
    nodeInner: {
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: 21,
      height: 42,
      justifyContent: 'center',
      width: 42,
    },
    doneOuter: {
      borderColor: colors.green,
    },
    doneInner: {
      backgroundColor: colors.green,
    },
    currentOuter: {
      borderColor: colors.green,
    },
    currentInner: {
      backgroundColor: colors.paleBlue,
    },
    disabledOuter: {
      borderColor: '#E8E8E8',
    },
    disabledInner: {
      backgroundColor: '#F8F8F8',
    },
    nodeLabel: {
      color: colors.ink,
      fontSize: 22,
      fontWeight: '500',
    },
    disabledNodeLabel: {
      color: '#CFCFCF',
    },
    connector: {
      backgroundColor: '#EAEAEA',
      borderRadius: 6,
      flex: 1,
      marginVertical: 10,
      width: 8,
    },
    activeConnector: {
      backgroundColor: colors.green,
    },
    disabledConnector: {
      backgroundColor: '#EFEFEF',
    },
    cardWrap: {
      flex: 1,
      marginBottom: 18,
      marginLeft: 14,
    },
  });
