export type Impact = 'Low' | 'Medium' | 'High' | 'Holiday';

export interface CalendarEvent {
  id: string;
  title: string;
  country: string;
  currency: string;
  date: string; // UTC ISO timestamp
  impact: Impact;
  forecast: number | string;
  previous: number | string;
  actual: number | string;
  description?: string;
  category?: 'Macro News' | 'Market Structure';
}
