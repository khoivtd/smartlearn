import { useLessonStore } from '@/store/useLessonStore';

describe('useLessonStore', () => {
  beforeEach(() => {
    useLessonStore.getState().resetProgress();
  });

  it('toggles step completion', () => {
    useLessonStore.getState().toggleStep('step-1');
    expect(useLessonStore.getState().completedSteps['step-1']).toBe(true);
  });
});
