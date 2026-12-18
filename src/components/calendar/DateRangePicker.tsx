"use client";

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onChange: (range: { startDate: string; endDate: string }) => void;
}

export default function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor="calendar-start-date">Start date</label>
      <input id="calendar-start-date" type="date" value={startDate} onChange={(event) => onChange({ startDate: event.target.value, endDate: endDate && event.target.value > endDate ? event.target.value : endDate })} className="!w-auto rounded-xl border-white/10 bg-[#111111] px-3 py-2 text-xs text-white" />
      <span className="text-xs text-zinc-600">to</span>
      <label className="sr-only" htmlFor="calendar-end-date">End date</label>
      <input id="calendar-end-date" type="date" value={endDate} min={startDate || undefined} onChange={(event) => onChange({ startDate: startDate || event.target.value, endDate: event.target.value })} className="!w-auto rounded-xl border-white/10 bg-[#111111] px-3 py-2 text-xs text-white" />
      {(startDate || endDate) && <button type="button" onClick={() => onChange({ startDate: '', endDate: '' })} className="rounded-lg px-2 py-1 text-[10px] font-semibold text-zinc-500 transition hover:bg-white/5 hover:text-white">Clear</button>}
    </div>
  );
}
