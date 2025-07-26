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
