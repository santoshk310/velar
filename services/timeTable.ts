import { API_DOMAIN } from '../config/api';
import { TimeTableEntry } from '../types/timeTable';

export async function getTimeTable(token: string): Promise<TimeTableEntry[]> {
  const response = await fetch(`${API_DOMAIN}/api/day-schedule/`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch time table');
  }

  return response.json();
}
