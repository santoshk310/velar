import { API_DOMAIN } from '../config/api';

export async function getWinResults(dayId: number, token: string) {
  if (!dayId || !token) {
    throw new Error('Missing required parameters');
  }

  try {
    const response = await fetch(`${API_DOMAIN}/api/win-results/?day=${dayId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Win results fetch error:', error);
    throw error;
  }
}

export function extractJodiNumber(winNumber: string): string {
  if (!winNumber || winNumber === '***-**-***') {
    return '**';
  }
  const parts = winNumber.split('-');
  return parts[1] || '**';
}
