import type { CalendarEvent } from '@/lib/calendar';

export type MarketEventCategory = 'Macro News' | 'Market Structure';

export interface MarketCalendarEvent extends CalendarEvent {
  category: MarketEventCategory;
  marketTag: 'Opex' | 'Rollover';
}

const iso = (year: number, month: number, day: number, hour = 15) => new Date(Date.UTC(year, month, day, hour)).toISOString();

const nthWeekday = (year: number, month: number, weekday: number, ordinal: number) => {
  const first = new Date(Date.UTC(year, month, 1));
  return 1 + ((weekday - first.getUTCDay() + 7) % 7) + (ordinal - 1) * 7;
};

export function generateMarketEvents(year: number): MarketCalendarEvent[] {
  const events: MarketCalendarEvent[] = [];
  const add = (event: Omit<MarketCalendarEvent, 'id'>) => events.push({ ...event, id: `structure-${year}-${events.length}` });

  for (let month = 0; month < 12; month += 1) {
    const opexDay = nthWeekday(year, month, 5, 3);
    const isQuarter = [2, 5, 8, 11].includes(month);
    add({
      title: isQuarter ? 'Quarterly Opex / Triple Witching' : 'Monthly Opex Day',
      country: 'US', currency: 'USD', date: iso(year, month, opexDay), impact: 'Medium',
      forecast: '', previous: '', actual: '', category: 'Market Structure', marketTag: 'Opex',
      description: isQuarter ? 'Quarterly options expiration and triple-witching session.' : 'Monthly options expiration session.',
    });

    if (isQuarter) {
      const rolloverWeekStart = nthWeekday(year, month, 1, 3);
      add({
        title: 'Contract Rollover Week',
        country: 'US', currency: 'USD', date: iso(year, month, rolloverWeekStart), impact: 'Medium',
        forecast: '', previous: '', actual: '', category: 'Market Structure', marketTag: 'Rollover',
        description: 'Quarterly futures contract transition week for major equity-index futures.',
      });
    }
  }

  return events.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
}
