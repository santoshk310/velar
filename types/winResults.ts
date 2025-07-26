export interface WinResult {
  id: number;
  day: number;
  day_name: string;
  short_name: string;
  color: string;
  win_number: string;
  result_date: string;
  created_at: string;
}

export interface ChartData {
  [key: string]: { // short_name as key
    jodiNumber: string;
    lastUpdated: string;
  }[];
}
