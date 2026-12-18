"use client";

import { useEffect, useState } from 'react';
import { Gift, X } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/dtm_trades_nq?jplx=MTJsc2c2NDEwOTMwcw%3D%3D&utm_source=qr';

export default function GiveawayToast() {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('dtm-giveaway-toast-dismissed') === '1') return;
    const timer = window.setTimeout(() => setVisible(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <aside className="giveaway-toast fixed inset-x-4 bottom-4 z-[80] animate-[toast-in_420ms_cubic-bezier(0.22,1,0.36,1)] sm:left-auto sm:right-6 sm:max-w-sm pb-[env(safe-area-inset-bottom)]" role="status">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#070707]/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl"><div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-400/10 blur-2xl" /><button aria-label="Dismiss giveaway notification" onClick={() => { sessionStorage.setItem('dtm-giveaway-toast-dismissed', '1'); setDismissed(true); }} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-zinc-500 transition hover:bg-white/10 hover:text-white"><X size={16} /></button><div className="relative"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-indigo-200/80"><Gift size={14} /> Community update</div><h2 className="mt-3 pr-7 text-base font-semibold text-white">Giveaways are coming</h2><p className="mt-2 text-xs leading-5 text-zinc-400">Upcoming account and evaluation giveaways from platforms like Lucid and Tradeify will be announced on Instagram.</p><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-xl bg-white px-3 py-2 text-xs font-bold text-black transition hover:bg-indigo-100">Follow on Instagram</a></div></div>
    </aside>
  );
}
