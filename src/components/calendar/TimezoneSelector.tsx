"use client";

import React, { useState, useRef, useEffect } from 'react';

interface TimezoneOption {
  label: string;
  value: string;
}

interface TimezoneSelectorProps {
  value: string;
  onChange: (value: string) => void;
  options: TimezoneOption[];
}

export default function TimezoneSelector({ value, onChange, options }: TimezoneSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#111111] border border-white/10 text-white px-4 py-2 rounded-xl text-xs focus:outline-none focus:border-white/40 transition-colors cursor-pointer flex items-center justify-between"
      >
        {options.find(opt => opt.value === value)?.label || value}
        <span className={`ml-2 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full mt-2 w-[200px] bg-[#111111] border border-white/10 rounded-xl shadow-xl z-50 p-1 transition-all duration-150"
          style={{ minWidth: '200px' }}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                value === opt.value ? 'bg-white text-black' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
