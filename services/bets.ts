import { API_DOMAIN } from '../config/api';

interface BetNumber {
  number: string;
  points: number;
}

interface BetRequest {
  game: number;
  day: number;
  bet_type: 'OPEN' | 'CLOSE';
  numbers: BetNumber[];
}

export const submitBet = async (data: BetRequest, accessToken: string) => {
  const response = await fetch(`${API_DOMAIN}/api/bets/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit bet');
  }

  return response.json();
};
