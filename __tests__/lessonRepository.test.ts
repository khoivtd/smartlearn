import { lessonRepository } from '@/services/repositories/lessonRepository';

describe('lessonRepository', () => {
  it('returns seeded lessons', async () => {
    const lessons = await lessonRepository.listLessons();
    expect(lessons.length).toBeGreaterThan(0);
    expect(lessons[0]).toHaveProperty('steps');
  });

  it('returns undefined for an unknown lesson', async () => {
    await expect(lessonRepository.getLessonById('missing')).resolves.toBeUndefined();
  });
});
