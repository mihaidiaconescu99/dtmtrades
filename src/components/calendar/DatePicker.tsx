"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // I'll use text symbols if lucide-react is not available, but let's assume standard icons or just text for now as I don't know if lucide is installed.

// Using simple arrows to avoid dependency issues during first pass
const ChevronLeftIcon = () => <span>‹</span>;
const ChevronRightIcon = () => <span>›</span>;

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value + 'T00:00:00') : null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    // Create a date object for the first day of the month and add (day - 1) days
    // We use the year, month, and day directly to ensure we get the local date
    const date = new Date(year, month, day);

    // Construct YYYY-MM-DD manually to avoid UTC/local timezone shifts
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const dateString = `${y}-${m}-${d}`;

    setSelectedDate(date);
    onChange(dateString);
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange('');
    setSelectedDate(null);
    setIsOpen(false);
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const year = currentMonth.getFullYear();
  const monthIndex = currentMonth.getMonth();

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#111111] border border-white/10 text-white px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-white/40 transition-colors cursor-pointer"
      >
        {value ? new Date(value + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Select Date'}
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full mt-2 w-64 bg-[#111111] border border-white/10 rounded-xl shadow-xl z-50 p-4 transition-all duration-150"
          style={{ minWidth: '256px', opacity: 1, transform: 'translateY(0px)' }}
        >
          <div className="flex justify-between items-center mb-4">
            <button onClick={prevMonth} className="p-1 hover:bg-white/5 rounded text-white/60">‹</button>
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">
              {months[monthIndex]} {year}
            </span>
            <button onClick={nextMonth} className="p-1 hover:bg-white/5 rounded text-white/60">›</button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day, i) => (
              <div key={i} className="text-[10px] font-bold text-white/30 mb-2">{day}</div>
            ))}
            {Array.from({ length: firstDayOfMonth(year, monthIndex) }).map((_, i) => (
              <div key={`empty-${i}`} className="h-8 w-8" />
            ))}
            {Array.from({ length: daysInMonth(year, monthIndex) }).map((_, i) => {
              const day = i + 1;
              const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === monthIndex && selectedDate?.getFullYear() === year;
              return (
                <button
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className={`h-8 w-8 flex items-center justify-center text-xs rounded-full transition-colors ${
                    isSelected ? 'bg-white text-black' : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between">
            <button
              onClick={() => {
                const today = new Date();
                setSelectedDate(today);
                onChange(today.toISOString().split('T')[0]);
                setIsOpen(false);
              }}
              className="text-[10px] text-white/60 hover:text-white"
            >
              Today
            </button>
            <button
              onClick={handleClear}
              className="text-[10px] text-rose-400 hover:text-rose-300"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
