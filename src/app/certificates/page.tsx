"use client";

import { useState } from 'react';
import { ArrowUpRight, CalendarDays, X } from 'lucide-react';
import { certificates, type Certificate } from '@/data/certificates';

export default function CertificatesPage() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-32 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl"><p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-300/80">Verified archive</p><h1 className="text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Payouts & milestones</h1><p className="mt-5 text-sm leading-7 text-zinc-400">A private record of funded accounts and payouts earned through disciplined execution.</p></div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((cert) => <button key={cert.id} onClick={() => setSelected(cert)} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] text-left transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.045]">
            <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-zinc-950 p-3 sm:min-h-[235px]"><img src={cert.imagePath} alt={`${cert.firm} ${cert.title}`} className="max-h-[235px] w-full object-contain transition duration-500 group-hover:scale-[1.02]" /><div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" /><span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur">{cert.kind}</span><ArrowUpRight size={17} className="absolute right-4 top-4 text-white/70 opacity-0 transition group-hover:opacity-100" /></div>
            <div className="p-5"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold text-zinc-500">{cert.firm}</p><h2 className="mt-1 text-lg font-semibold tracking-tight text-white">{cert.payoutLabel}</h2></div><CalendarDays size={16} className="mt-1 text-zinc-600" /></div><p className="mt-3 text-xs leading-5 text-zinc-400">{cert.description}</p><div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[10px] uppercase tracking-[0.16em] text-zinc-600"><span>{cert.date}</span><span>{cert.accountSize}</span></div></div>
          </button>)}
        </div>
      </div>
      {selected && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md" onClick={() => setSelected(null)}><div className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#090909] shadow-2xl" onClick={(event) => event.stopPropagation()}><button onClick={() => setSelected(null)} aria-label="Close certificate" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-white/70 backdrop-blur hover:text-white"><X size={18} /></button><div className="max-h-[78vh] overflow-auto bg-black"><img src={selected.imagePath} alt={`${selected.firm} ${selected.title}`} className="mx-auto max-h-[78vh] w-full object-contain" /></div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-5"><div><p className="text-xs text-zinc-500">{selected.firm} · {selected.date}</p><h2 className="mt-1 font-semibold text-white">{selected.payoutLabel}</h2></div><p className="text-xs text-zinc-500">{selected.accountSize} account</p></div></div></div>}
    </main>
  );
}
