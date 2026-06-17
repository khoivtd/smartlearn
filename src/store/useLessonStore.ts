import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { appStorage } from '@/services/storage/appStorage';

type LessonState = {
  completedSteps: Record<string, boolean>;
  selectedCategoryId: string;
  setSelectedCategory: (categoryId: string) => void;
  toggleStep: (stepId: string) => void;
  resetProgress: () => void;
};

export const useLessonStore = create<LessonState>()(
  persist(
    (set) => ({
      completedSteps: {},
      selectedCategoryId: 'language',
      setSelectedCategory: (selectedCategoryId) => set({ selectedCategoryId }),
      toggleStep: (stepId) =>
        set((state) => ({
          completedSteps: {
            ...state.completedSteps,
            [stepId]: !state.completedSteps[stepId],
          },
        })),
      resetProgress: () => set({ completedSteps: {} }),
    }),
    {
      name: 'smartlearn:lessons',
      storage: createJSONStorage(() => appStorage),
    },
  ),
);
