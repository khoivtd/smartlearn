import React from 'react';
import { FlatList, ViewStyle } from 'react-native';
import { LessonCard } from './LessonCard';
import type { Lesson } from '@/types/domain';

type LessonCarouselProps = {
  lessons: Lesson[];
  lessonsContentStyle: ViewStyle;
};

export function LessonCarousel({ lessons, lessonsContentStyle }: LessonCarouselProps) {
  return (
    <FlatList
      horizontal
      data={lessons}
      keyExtractor={(lesson) => lesson.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={lessonsContentStyle}
      renderItem={({ item: lessonCard }) => <LessonCard lessonCard={lessonCard} />}
    />
  );
}
