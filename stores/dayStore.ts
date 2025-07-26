import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Day } from '../types/day';

interface DayStore {
  days: Day[];
  setDays: (days: Day[]) => void;
  getDayById: (id: number) => Day | undefined;
}

export const useDayStore = create(
  persist<DayStore>(
    (set, get) => ({
      days: [],
      setDays: (days) => set({ days }),
      getDayById: (id) => get().days.find(day => day.id === id)
    }),
    {
      name: 'day-storage',
      getStorage: () => AsyncStorage,
    }
  )
);
