import { NextResponse } from 'next/server';
import { generateMarketEvents } from '@/lib/market-events';

export const dynamic = 'force-dynamic';

type ForexFactoryEvent = {
  title?: string; country?: string; date?: string; impact?: string;
  forecast?: string | number; previous?: string | number; actual?: string | number;
};

export async function GET() {
  try {
    const response = await fetch('https://nfs.faireconomy.media/ff_calendar_thisweek.json', {
      cache: 'no-store',
      headers: { 'User-Agent': 'DTMTradesEconomicCalendar/1.0' },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`Forex Factory feed returned ${response.status}`);
    const source = await response.json() as ForexFactoryEvent[];
    const events = source.filter((item) => item.country === 'USD' && item.title && item.date).map((item, index) => ({
      id: `ff-${item.date}-${index}`,
      title: item.title!,
      country: 'US', currency: 'USD', date: item.date!,
      impact: item.impact === 'High' ? 'High' : item.impact === 'Medium' ? 'Medium' : 'Low',
      forecast: item.forecast ?? '', previous: item.previous ?? '', actual: item.actual ?? '',
      category: 'Macro News' as const,
    }));
    const now = new Date();
    const structural = generateMarketEvents(now.getFullYear()).filter((event) => {
      const date = new Date(event.date);
      return date.getMonth() === now.getMonth();
    });
    return NextResponse.json([...events, ...structural].sort((a, b) => Date.parse(a.date) - Date.parse(b.date)), {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (error) {
    console.error('Economic calendar feed error:', error);
    return NextResponse.json({ error: 'Could not load the Forex Factory weekly feed.' }, { status: 502 });
  }
}
