export interface GameRatio {
  id: number;
  game: number;
  game_name: string;
  game_type: number;
  game_type_name: 'Game' | 'Starline' | 'Jackpot';
  win_prize: number;
}
