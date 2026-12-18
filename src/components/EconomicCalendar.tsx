"use client";

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, Clock3 } from 'lucide-react';
import { generateMarketEvents } from '@/lib/market-events';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const pad = (value: number) => String(value).padStart(2, '0');
const dateKey = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;

export default function EconomicCalendar() {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(() => dateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  const events = useMemo(() => generateMarketEvents(month.getFullYear()), [month]);
  const eventsByDate = useMemo(() => new Map(events.map((event) => [event.date.slice(0, 10), event])), [events]);
  const selectedEvent = eventsByDate.get(selectedDate);
  const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const shiftMonth = (amount: number) => setMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  const dateLabel = new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-28 text-white sm:px-8 sm:pt-36">
      <header className="mb-10 flex flex-col gap-6 border-b border-white/10 pb-8 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-300">DTM / MARKET DESK</p>
          <h1 className="text-4xl font-medium tracking-[-0.06em] sm:text-6xl">Market calendar</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">A focused view of futures rollover and monthly options expiration dates.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-400"><span className="h-2 w-2 rounded-full bg-amber-300" /> Key market date</div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:gap-10">
        <section className="rounded-3xl border border-white/10 bg-[#0b0b0d] p-4 shadow-2xl sm:p-7" aria-label="Calendar">
          <div className="mb-6 flex items-center justify-between">
            <div><p className="text-xs text-zinc-500">US index futures</p><h2 className="mt-1 text-2xl font-medium tracking-tight">{MONTHS[month.getMonth()]} <span className="text-zinc-500">{month.getFullYear()}</span></h2></div>
            <div className="flex gap-2">
              <button onClick={() => shiftMonth(-1)} aria-label="Previous month" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 hover:bg-white/10"><ChevronLeft size={18} /></button>
              <button onClick={() => shiftMonth(1)} aria-label="Next month" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 hover:bg-white/10"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 border-b border-white/10 pb-3 text-center text-[10px] font-semibold uppercase tracking-wider text-zinc-600">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div>
          <div className="mt-2 grid grid-cols-7 gap-1 sm:gap-2">
            {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length: days }, (_, i) => {
              const day = i + 1;
              const key = dateKey(month.getFullYear(), month.getMonth(), day);
              const event = eventsByDate.get(key);
              const active = selectedDate === key;
              return <button key={key} onClick={() => setSelectedDate(key)} aria-label={`${key}${event ? `, ${event.title}` : ''}`} className={`relative flex aspect-square min-h-10 flex-col items-center justify-center rounded-xl text-sm transition sm:rounded-2xl ${active ? 'bg-white text-black' : 'text-zinc-300 hover:bg-white/[0.07]'} ${event && !active ? 'border border-amber-300/30 bg-amber-300/[0.06]' : ''}`}>
                <span>{day}</span>{event && <span className={`mt-1 h-1.5 w-1.5 rounded-full ${active ? 'bg-amber-500' : 'bg-amber-300'}`} />}
              </button>;
            })}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[11px] text-zinc-500"><span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-amber-300" />OPEX</span><span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-amber-300" />Contract rollover</span></div>
        </section>

        <aside className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#141416] to-[#09090a] p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xs text-zinc-500"><CalendarDays size={15} /> SELECTED DATE</div>
          <h2 className="mt-4 text-xl font-medium">{dateLabel}</h2>
          {selectedEvent ? <article className="mt-7 rounded-2xl border border-amber-200/20 bg-amber-200/[0.06] p-5">
            <span className="inline-flex rounded-full border border-amber-200/20 bg-amber-200/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200">{selectedEvent.marketTag}</span>
            <h3 className="mt-4 text-lg font-medium">{selectedEvent.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{selectedEvent.description}</p>
            <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-zinc-500"><Clock3 size={14} />US market session · date only</p>
          </article> : <div className="mt-7 rounded-2xl border border-dashed border-white/10 p-5"><p className="text-sm text-zinc-300">No key date scheduled.</p><p className="mt-2 text-xs leading-5 text-zinc-500">OPEX and quarterly futures rollover dates are highlighted in amber.</p></div>}
          <p className="mt-6 text-[11px] leading-5 text-zinc-600">Dates are planning references. Check the exchange calendar for contract-specific settlement details.</p>
        </aside>
      </div>
    </section>
  );
}
