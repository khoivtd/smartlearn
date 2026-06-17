import { streakDays, topicTabs } from '@/data/analytics';

const latency = 140;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const analyticsRepository = {
  async getWeeklyProgress() {
    await wait(latency);
    return streakDays;
  },

  async getSkillScores() {
    await wait(latency);
    return topicTabs;
  },
};
