export type CategoryIds = 'all' | 'letters' | 'colors' | 'shapes';
export type ToneColors = 'blue' | 'lavender' | 'green' | 'pink' | 'yellow' | 'mint';
export type LessonStepStatus = 'done' | 'current' | 'upcoming' | 'disabled';

export type LessonCategory = {
  id: CategoryIds;
  title: string;
  emoji: string;
  count: string;
  bgColor: ToneColors;
};

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryIds;
  lessons?: number;
  minutes?: number;
  progress: number;
  bgColor: ToneColors;
  level: 'Easy' | 'Medium' | 'Hard';
  illustration: 'robot' | 'idea' | 'avatar';
  steps: LessonStep[];
};

export type SkillScore = {
  id: string;
  title: string;
  value: number;
  delta: number;
  bgColor: ToneColors;
};

export type WeeklyPoint = {
  day: string;
  value: number;
};

export type StreakDay = {
  label: string;
  completed?: boolean;
  current?: boolean;
};

export type TopicTab = {
  id: string;
  label: string;
};

export type ChartBarDatum = {
  label: string;
  value: number;
  highlighted?: boolean;
  badge?: string;
};

export type LessonStep = {
  id: string;
  order: number;
  title: string;
  description: string;
  duration: string;
  cta: string;
  status: LessonStepStatus;
  backgroundColor: string;
};
