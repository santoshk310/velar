import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChartData } from '../types/winResults';

interface ChartStore {
  chartData: ChartData;
  lastUpdated: string | null;
  setChartData: (dayName: string, data: { jodiNumber: string; lastUpdated: string; }[]) => void;
  needsUpdate: (dayName: string) => boolean;
}

export const useChartStore = create(
  persist<ChartStore>(
    (set, get) => ({
      chartData: {},
      lastUpdated: null,
      setChartData: (dayName, data) => set(state => ({
        chartData: { ...state.chartData, [dayName]: data }
      })),
      needsUpdate: (dayName) => {
        const state = get();
        const dayData = state.chartData[dayName];
        if (!dayData?.length) return true;
        
        const lastUpdate = new Date(dayData[0].lastUpdated);
        const today = new Date();
        return lastUpdate.toDateString() !== today.toDateString();
      }
    }),
    {
      name: 'chart-storage',
      getStorage: () => AsyncStorage,
    }
  )
);
