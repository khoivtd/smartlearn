import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StateStorage } from 'zustand/middleware';

export const appStorage: StateStorage = {
  getItem: async (name: string) => AsyncStorage.getItem(name),
  setItem: async (name: string, value: string) => AsyncStorage.setItem(name, value),
  removeItem: async (name: string) => AsyncStorage.removeItem(name)
};
