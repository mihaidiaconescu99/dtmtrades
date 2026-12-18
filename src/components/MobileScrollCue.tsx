"use client";

import { useEffect, useState } from "react";

export default function MobileScrollCue() {
  const [revealActive, setRevealActive] = useState(false);
  const [videoComplete, setVideoComplete] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateReveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const strategy = document.getElementById("strategy");
        if (!strategy) {
          setRevealActive(false);
          return;
        }
        setRevealActive(strategy.getBoundingClientRect().top <= window.innerHeight);
      });
    };
    const handleProgress = (event: Event) => {
      const progress = (event as CustomEvent<number>).detail;
      setVideoComplete(progress >= 1);
    };

    window.addEventListener("scroll", updateReveal, { passive: true });
    window.addEventListener("resize", updateReveal);
    window.addEventListener("dtm:strategy-progress", handleProgress);
    updateReveal();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateReveal);
      window.removeEventListener("resize", updateReveal);
      window.removeEventListener("dtm:strategy-progress", handleProgress);
    };
  }, []);

  const cueVisible = revealActive && !videoComplete;

  return (
    <div
      aria-hidden="true"
      className={`mobile-scroll-cue md:hidden${cueVisible ? "" : " mobile-scroll-cue-inactive"}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
        <path d="m5 9 7 7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
