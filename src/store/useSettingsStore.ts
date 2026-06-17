import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { appStorage } from '@/services/storage/appStorage';

export type AppThemeMode = 'system' | 'light' | 'dark';

type SettingsState = {
  themeMode: AppThemeMode;
  reducedMotion: boolean;
  setThemeMode: (mode: AppThemeMode) => void;
  toggleReducedMotion: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      reducedMotion: false,
      setThemeMode: (themeMode) => set({ themeMode }),
      toggleReducedMotion: () => set((state) => ({ reducedMotion: !state.reducedMotion })),
    }),
    {
      name: 'smartlearn:settings',
      storage: createJSONStorage(() => appStorage),
    },
  ),
);
