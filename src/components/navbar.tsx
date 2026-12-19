"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { name: 'Strategy', href: '/#strategy' },
  { name: 'Prop Firms', href: '/prop-firms' },
  { name: 'Certificates', href: '/certificates' },
  { name: 'Economic Calendar', href: '/economic-calendar' },
];

const socials = [
  { name: 'TikTok', url: 'https://www.tiktok.com/@dtm_tradess?is_from_webapp=1&sender_device=pc', icon: 'tiktok' },
  { name: 'Instagram', url: 'https://www.instagram.com/dtm_trades_nq?jplx=MTJsc2c2NDEwOTMwcw%3D%3D&utm_source=qr', icon: 'instagram' },
  { name: 'YouTube', url: 'https://www.youtube.com/@DTMTradess', icon: 'youtube' },
];

function SocialIcon({ type }: { type: string }) {
  if (type === 'tiktok') return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true" style={{ color: '#fe2c55' }}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
  if (type === 'instagram') return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="url(#ig-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="ig-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f58529" />
          <stop offset="50%" stopColor="#dd2a7b" />
          <stop offset="100%" stopColor="#8134af" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="#E4405F" stroke="none" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true" style={{ color: '#ff0000' }}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <nav className="pointer-events-auto fixed inset-x-0 top-0 z-[9999] md:z-50 md:border-b md:border-white/[0.09] bg-[#000000]">
      <div className="pointer-events-auto mx-auto hidden h-[72px] max-w-[1480px] items-center justify-between gap-6 px-5 sm:px-8 md:flex">
        <Link href="/#strategy" className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-[-0.06em] text-white"><Image src="/dtmtrades-avatar.png" width={36} height={36} alt="" className="h-9 w-9 rounded-full border border-white/15 object-cover object-[center_35%]" />DTM<span className="text-zinc-500">/</span>Trades</Link>
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => <Link key={link.name} href={link.href} className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/[0.05] hover:text-white">{link.name}</Link>)}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1">
            {socials.map(({ name, url, icon }) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center rounded-lg text-white/90 transition hover:bg-white/[0.08] hover:text-white"><SocialIcon type={icon} /></a>)}
          </div>
          <a href="https://discord.gg/XKWYSRdGZW" target="_blank" rel="noopener noreferrer" className="group relative isolate inline-flex overflow-hidden rounded-full p-px text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,255,255,0.08)] transition hover:shadow-[0_0_30px_rgba(255,255,255,0.16)]">
            <span className="pointer-events-none absolute inset-[-180%] animate-[spin_4.5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_292deg,rgba(255,255,255,0.9)_326deg,rgba(255,255,255,0.25)_344deg,transparent_360deg)]" />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#09090b] px-3.5 py-2"><MessageCircle size={17} strokeWidth={2} /> <span className="hidden sm:inline">Join Discord</span></span>
          </a>
        </div>
      </div>

      <div className="absolute left-[16px] right-[16px] top-[calc(env(safe-area-inset-top)+8px)] flex h-[56px] items-center justify-between rounded-full border border-white/10 bg-[#111111]/95 px-3 shadow-[0_8px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl md:hidden">
        <Link href="/#strategy" aria-label="Dtmtrades home" className="flex min-w-[116px] items-center gap-2 text-[13px] font-semibold tracking-tight text-white"><Image src="/dtmtrades-avatar.png" width={34} height={34} alt="" className="h-[34px] w-[34px] shrink-0 rounded-full border border-white/15 object-cover object-[center_35%]" />Dtmtrades</Link>
        <div className="mobile-socials flex items-center gap-0.5">
          {socials.map(({ name, url, icon }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid h-9 w-9 place-items-center rounded-full text-white/90 transition hover:bg-white/10">
              <SocialIcon type={icon} />
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-site-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        {mobileMenuOpen && (
          <div id="mobile-site-menu" className="pointer-events-auto absolute inset-x-0 top-[calc(100%+8px)] z-[9999] mx-auto rounded-2xl border border-white/10 bg-[#111111]/[0.98] p-2 shadow-2xl backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10">
              {link.name}
            </Link>
          ))}
          </div>
        )}
      </div>
    </nav>
  );
}
