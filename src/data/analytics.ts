import type { ChartBarDatum, StreakDay, TopicTab } from '@/types/domain';

export const streakDays: StreakDay[] = [
  { label: 'Mon', completed: true },
  { label: 'Tue', completed: true },
  { label: 'Wed', completed: true },
  { label: 'Thu', current: true },
  { label: 'Fri' },
  { label: 'Sat' },
  { label: 'Sun' },
];

export const topicTabs: TopicTab[] = [
  { id: 'letters', label: 'Letters' },
  { id: 'colors', label: 'Colors' },
  { id: 'shapes', label: 'Shapes' },
  { id: 'animals', label: 'Animals' },
];

export const chartData: ChartBarDatum[] = [
  { label: 'Mon', value: 56 },
  { label: 'Tue', value: 76 },
  { label: 'Wed', value: 68 },
  { label: 'Thu', value: 74, highlighted: true, badge: '+30%' },
  { label: 'Fri', value: 56 },
  { label: 'Sat', value: 40 },
  { label: 'Sun', value: 67 },
];
