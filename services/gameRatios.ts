import { API_DOMAIN } from '../config/api';
import { GameRatio } from '../types/gameRatio';

export async function getGameRatios(token: string): Promise<GameRatio[]> {
  const response = await fetch(`${API_DOMAIN}/api/game-ratios/`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch game ratios');
  }

  return response.json();
}
