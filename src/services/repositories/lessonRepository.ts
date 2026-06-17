import { lessons } from '@/data/lessons';
import type { Lesson } from '@/types/domain';

const latency = 160;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const lessonRepository = {
  async listLessons(): Promise<Lesson[]> {
    await wait(latency);
    return lessons;
  },

  async getLessonById(id: string): Promise<Lesson | undefined> {
    await wait(latency);
    return lessons.find((lesson) => lesson.id === id);
  },
};
