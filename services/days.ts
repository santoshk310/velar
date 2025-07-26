import { API_DOMAIN } from '../config/api';

export interface Game {
  id: number;
  name: string;
  image: string;
  color: string;
}

export interface Day {
  id: number;
  name: string;
  win_number: string;
  open_time: string;
  close_time: string;
  games: Game[];
}

let daysCache: Day[] = [];

export const fetchDays = async (accessToken: string): Promise<Day[]> => {
  try {
    const response = await fetch(`${API_DOMAIN}/api/days/`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();
    daysCache = data;
    return data;
  } catch (error) {
    console.error('Failed to fetch days:', error);
    return [];
  }
};

export const getDayIdByName = (dayName: string): number | null => {
  const day = daysCache.find(d => d.name === dayName);
  return day?.id ?? null;
};
