"use client";

import { useEffect, useRef, useState } from 'react';
import HeroVideo from '@/components/HeroVideo';
import FaceFlipTitle from '@/components/FaceFlipTitle';

const STRATEGY_STEPS = [
  { id: 1, title: 'Market opens', startTime: 0, endTime: 10, active: false },
  { id: 2, title: 'Wait for sell side liquidity to get swept', startTime: 10, endTime: 24, active: false },
  { id: 3, title: 'Drop down to the 15 second timeframe', startTime: 24, endTime: 32, active: false },
  { id: 4, title: 'Wait for an inversion fair value gap', startTime: 32, endTime: 41, active: false },
  { id: 5, title: 'Once the gap closes, enter a long position targeting the low resistance liquidity and the one hour untapped above. Stop loss at the protected low.', startTime: 41, endTime: 59, active: false },
  { id: 6, title: 'Let your trade play out', startTime: 59, endTime: 999, active: false },
];

const HERO_SOCIALS = [
  { label: 'TikTok', url: 'https://www.tiktok.com/@dtm_tradess?is_from_webapp=1&sender_device=pc', type: 'tiktok' },
  { label: 'Instagram', url: 'https://www.instagram.com/dtm_trades_nq?jplx=MTJsc2c2NDEwOTMwcw%3D%3D&utm_source=qr', type: 'instagram' },
  { label: 'YouTube', url: 'https://www.youtube.com/@DTMTradess', type: 'youtube' },
];

function SocialIcon({ type }: { type: string }) {
  if (type === 'tiktok') return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true" style={{ color: '#fe2c55' }}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
  if (type === 'instagram') return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[19px] w-[19px]" fill="none" stroke="url(#ig-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true" style={{ color: '#ff0000' }}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function StrategyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767.98px)');
    let frame = 0;

    const updateStagePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const stage = stageRef.current;
        if (!section || !stage) return;

        if (!mobileQuery.matches) {
          stage.style.transform = '';
          return;
        }

        const sectionTop = section.getBoundingClientRect().top;
        const maxOffset = Math.max(section.offsetHeight - stage.offsetHeight, 0);
        const offset = Math.min(maxOffset, Math.max(0, -sectionTop));
        stage.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener('scroll', updateStagePosition, { passive: true });
    window.addEventListener('resize', updateStagePosition);
    mobileQuery.addEventListener('change', updateStagePosition);
    updateStagePosition();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateStagePosition);
      window.removeEventListener('resize', updateStagePosition);
      mobileQuery.removeEventListener('change', updateStagePosition);
    };
  }, []);

  return (
    <section id="strategy" ref={(node) => { sectionRef.current = node; }} className="mobile-order-strategy relative h-[500vh] overflow-clip bg-black">
      <div ref={stageRef} className="mobile-strategy-stage sticky top-0 flex w-full items-center justify-center overflow-hidden md:h-screen">
        <div className="mobile-strategy-inner mx-auto flex h-full w-full max-w-[1480px] items-center justify-center gap-8 px-0 md:gap-10 md:px-6">
          <div className="mobile-strategy-video-slot flex-[4] w-full">
            <HeroVideo
              scrollContainerRef={sectionRef}
              onUpdate={(time, dur, progress) => {
                setCurrentTime(time);
                setDuration(dur);
              }}
            />
          </div>
          <div className="hidden w-[350px] flex-col items-start gap-8 md:flex">
            <div className="relative rounded-3xl border border-white/10 bg-zinc-950/75 p-6 backdrop-blur-xl shadow-2xl">
              <div className="absolute inset-x-0 -top-px h-px bg-white/20" />
              <div className="mb-1 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-zinc-700 bg-zinc-800 text-xs">DT</div>
                <div className="rounded-full border border-white/10 bg-black/40 px-4 py-1.5 backdrop-blur-md">
                  <h2 className="text-xl font-bold text-white">DTM Trades</h2>
                </div>
              </div>
              <div className="flex w-full max-w-[450px] flex-row gap-2">
                {HERO_SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                  >
                    <span className="grid h-8 w-8 shrink-0 overflow-visible flex items-center justify-center rounded-lg bg-white/[0.08] text-white transition group-hover:bg-white group-hover:text-black">
                      <SocialIcon type={social.type} />
                    </span>
                    {social.label}
                  </a>
                ))}
              </div>
              <div className="w-full max-w-[340px] pt-4">
                <p className="text-sm leading-relaxed text-zinc-400">
                  I’m DTM Trades. I ve been trading the IFVG entry model for the last two years, after losing all my money with the outdated TJR bootcamp strategy — helping every trader, no matter the model. Join the Discord.
                </p>
              </div>
            </div>
            <div className="w-full">
              <FaceFlipTitle currentTime={currentTime} steps={STRATEGY_STEPS.map(({ title, startTime, endTime }) => ({ title, startTime, endTime }))} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
