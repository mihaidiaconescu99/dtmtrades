"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, RefreshCw, ArrowRight } from 'lucide-react';
import type { CalendarEvent } from '@/lib/calendar';

type Event = CalendarEvent & { marketTag?: 'Opex' | 'Rollover' };
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const pad = (n: number) => String(n).padStart(2, '0');
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const tone = (event: Event) => event.category === 'Market Structure' ? 'purple' : /bank holiday/i.test(event.title) ? 'gray' : event.impact.toLowerCase();
const colors: Record<string, string> = { High: 'bg-red-500', Medium: 'bg-orange-400', Low: 'bg-yellow-300', Holiday: 'bg-zinc-400', purple: 'bg-violet-400', gray: 'bg-zinc-400' };
const shadows: Record<string, string> = { High: 'shadow-[inset_0_0_36px_rgba(239,68,68,.10)]', Medium: 'shadow-[inset_0_0_36px_rgba(251,146,60,.10)]', Low: 'shadow-[inset_0_0_36px_rgba(250,204,21,.09)]', Holiday: 'shadow-[inset_0_0_36px_rgba(161,161,170,.10)]', purple: 'shadow-[inset_0_0_36px_rgba(167,139,250,.12)]', gray: 'shadow-[inset_0_0_36px_rgba(161,161,170,.10)]' };

export default function EconomicCalendar() {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [range, setRange] = useState<[string, string]>(() => { const d = new Date(); const k = keyOf(d.getFullYear(), d.getMonth(), d.getDate()); return [k, k]; });
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [selectedDay, setSelectedDay] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); });
  const [enabled, setEnabled] = useState({ High: true, Medium: true, Low: true });
  const [dragging, setDragging] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragged = useRef(false);
  const dragStart = useRef('');
  const refreshed = useRef('');
  const refresh = async () => {
    setLoading(true);
    try { const r = await fetch('/api/economic-calendar', { cache: 'no-store' }); if (!r.ok) throw new Error('Feed unavailable'); setEvents(await r.json()); refreshed.current = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
    catch { setEvents([]); }
    finally { setLoading(false); }
  };
  useEffect(() => { void refresh(); }, []);
  useEffect(() => {
    const stop = () => { if (pressTimer.current) clearTimeout(pressTimer.current); setDragging(false); };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-date]');
      const key = target?.dataset.date;
      if (key) setRange([dragStart.current, key]);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', stop); window.removeEventListener('pointercancel', stop); };
  }, [dragging]);

  const filtered = useMemo(() => events.filter((e) => e.category === 'Market Structure' || enabled[e.impact as keyof typeof enabled]), [events, enabled]);
  const byDate = useMemo(() => { const map = new Map<string, Event[]>(); for (const e of filtered) { const k = e.date.slice(0, 10); map.set(k, [...(map.get(k) ?? []), e]); } return map; }, [filtered]);
  const dates = useMemo(() => { const a = new Date(`${range[0]}T12:00:00`), b = new Date(`${range[1]}T12:00:00`); const lo = a < b ? a : b, hi = a < b ? b : a; const out: string[] = []; for (const d = new Date(lo); d <= hi; d.setDate(d.getDate() + 1)) out.push(keyOf(d.getFullYear(), d.getMonth(), d.getDate())); return out; }, [range]);
  const selectedEvents = dates.flatMap((d) => byDate.get(d) ?? []);
  const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const moveSelectedDay = (amount: number) => {
    const next = new Date(selectedDay);
    next.setDate(next.getDate() + amount);
    setSelectedDay(next);
    const key = keyOf(next.getFullYear(), next.getMonth(), next.getDate());
    setRange([key, key]);
    setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
  };
  const select = (key: string) => { if (dragged.current) { dragged.current = false; return; } if (dragging) setRange(([start]) => [start, key]); else setRange([key, key]); setSelectedDay(new Date(`${key}T12:00:00`)); };
  const startDrag = (key: string) => { dragged.current = false; dragStart.current = key; setRange([key, key]); pressTimer.current = setTimeout(() => { dragged.current = true; setDragging(true); }, 520); };

  return <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 text-white sm:px-8 sm:pt-32">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl font-medium tracking-[-.05em] sm:text-5xl">Economic calendar</h1><button onClick={() => void refresh()} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:bg-white/10"><RefreshCw size={14} className={loading ? 'animate-spin' : ''}/>Refresh{refreshed.current && <span className="text-zinc-500">· {refreshed.current}</span>}</button></div>
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)]">
      <section className="rounded-[28px] border border-white/10 bg-[#0b0c0f] p-4 shadow-2xl sm:p-6" aria-label="Economic calendar">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-y-3"><h2 className="w-full whitespace-nowrap text-base font-medium sm:w-auto sm:text-xl">{expanded ? <>{MONTHS[month.getMonth()]} <span className="text-zinc-500">{month.getFullYear()}</span></> : selectedDay.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</h2><div className="ml-auto flex gap-2"><button onClick={() => expanded ? setMonth(new Date(month.getFullYear(), month.getMonth()-1,1)) : moveSelectedDay(-1)} aria-label={expanded?'Previous month':'Previous day'} className="grid h-9 w-9 place-items-center rounded-full border border-white/10"><ChevronLeft size={17}/></button><button onClick={() => expanded ? setMonth(new Date(month.getFullYear(), month.getMonth()+1,1)) : moveSelectedDay(1)} aria-label={expanded?'Next month':'Next day'} className="grid h-9 w-9 place-items-center rounded-full border border-white/10"><ChevronRight size={17}/></button><button onClick={() => setExpanded(v=>!v)} aria-label={expanded?'Collapse calendar':'Expand calendar'} className="grid h-9 w-9 place-items-center rounded-full border border-white/10"><ChevronUp className={expanded?'':'rotate-180'} size={17}/></button></div></div>
        <div className="mb-4 flex flex-wrap gap-2">{(['High','Medium','Low'] as const).map((impact)=><button key={impact} onClick={()=>setEnabled((v)=>({...v,[impact]:!v[impact]}))} aria-pressed={enabled[impact]} className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] transition ${enabled[impact]?'border-white/15 bg-white/[.06] text-white':'border-transparent text-zinc-600 line-through'}`}><i className={`h-2 w-2 rounded-full ${colors[impact]}`}/>{impact}</button>)}</div>
        <p className="mb-4 text-[10px] text-zinc-600">{expanded ? `Hold a date and drag to select a range · ${loading?'Loading Forex Factory…':'USD · Forex Factory'}` : loading ? 'Loading Forex Factory…' : 'USD · Forex Factory'}</p>
        {expanded && <>
        <div className="grid grid-cols-7 pb-2 text-center text-[10px] uppercase tracking-wider text-zinc-500">{WEEKDAYS.map(x=><span key={x}>{x}</span>)}</div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const day = i + 1;
            const key = keyOf(month.getFullYear(), month.getMonth(), day);
            const dayEvents = byDate.get(key) ?? [];
            const active = dates.includes(key);
            const impacts = [...new Set(dayEvents.map(tone))];
            return <button key={key} data-date={key} onPointerDown={() => startDrag(key)} onPointerEnter={() => { if (dragging) setRange(([start]) => [start, key]); }} onClick={() => select(key)} aria-label={`${key}${dayEvents.length ? `, ${dayEvents.length} events` : ''}`} className={`relative flex aspect-square min-h-10 touch-none flex-col items-center justify-center rounded-xl text-sm transition-all ${active ? 'bg-white text-black scale-[1.03]' : 'text-zinc-300 hover:bg-white/[.07]'} ${impacts.length ? shadows[impacts[0]] : ''}`}>
              <span>{day}</span>
              {dayEvents.length > 0 && <span className="mt-1 flex gap-0.5">{impacts.slice(0, 3).map((impact, index) => <i key={`${impact}${index}`} className={`h-1.5 w-1.5 rounded-full ${colors[impact] ?? 'bg-zinc-400'}`} />)}</span>}
              {key === range[0] && range[0] !== range[1] && <ArrowRight className="absolute -right-2 top-1/2 h-3 w-3 animate-pulse text-white" />}
            </button>;
          })}
        </div>
        </>}
      </section>
      <section className="min-h-[420px] rounded-[28px] border border-white/10 bg-[#0b0c0f] p-4 sm:p-6" aria-label="Events on selected dates"><div className="mb-4 flex justify-end"><span className="text-xs text-zinc-500">{selectedEvents.length} events</span></div><div className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">{selectedEvents.length?selectedEvents.map((e)=><article key={e.id} className={`rounded-2xl border border-white/[.06] bg-white/[.02] p-4 ${shadows[tone(e)]}`}><div className="flex items-start gap-3"><i className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${colors[tone(e)]??colors[e.impact]??'bg-zinc-400'}`}/><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-medium">{e.title}</h3>{e.category !== 'Market Structure' && <time className="text-xs text-zinc-500">{new Date(e.date).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</time>}</div>{e.category !== 'Market Structure' && <div className="mt-3 grid grid-cols-3 gap-2 text-xs"><span className="text-zinc-500">Actual <b className="ml-1 text-white">{e.actual||'—'}</b></span><span className="text-zinc-500">Forecast <b className="ml-1 text-white">{e.forecast||'—'}</b></span><span className="text-zinc-500">Previous <b className="ml-1 text-white">{e.previous||'—'}</b></span></div>}</div></div></article>):<div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-white/10 text-sm text-zinc-500">{loading?'Loading events…':'No matching USD events on these dates.'}</div>}</div></section>
    </div>
  </section>;
}
