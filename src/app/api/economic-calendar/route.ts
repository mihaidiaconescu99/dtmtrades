import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { generateMarketEvents } from '@/lib/market-events';

export async function GET() {
  try {
    const dataPath = path.join(process.cwd(), 'src', 'data', 'calendar-feed.json');

    if (!fs.existsSync(dataPath)) {
      return NextResponse.json({ error: `File not found at ${dataPath}` }, { status: 404 });
    }

    const fileData = fs.readFileSync(dataPath, 'utf8');
    const macroEvents = (JSON.parse(fileData) as Array<Record<string, unknown>>).map((event) => ({ ...event, date: String(event.date), category: 'Macro News' as const }));
    const years = [...new Set(macroEvents.map((event) => new Date(String(event.date)).getUTCFullYear()))];
    const calendarData = [...macroEvents, ...years.flatMap((year) => generateMarketEvents(year))].sort((a, b) => Date.parse(String(a.date)) - Date.parse(String(b.date)));

    return NextResponse.json(calendarData, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: `Internal Server Error: ${error instanceof Error ? error.message : 'Unknown'}` }, { status: 500 });
  }
}
