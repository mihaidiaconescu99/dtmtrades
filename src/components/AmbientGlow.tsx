"use client";

import React, { useEffect, useRef } from 'react';

/**
 * AmbientGlow component provides a scroll-driven, continuous color wash.
 * It interpolates between a muted red/green glow at the top and a muted blue/purple
 * glow at the bottom of the page.
 */
export default function AmbientGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);
  const currentProgress = useRef(0);
  const targetProgress = useRef(0);

  useEffect(() => {
    const updateProgress = () => {
      if (containerRef.current) {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        // Normalize scroll progress to 0-1 based on a 500vh height (matching the strategy section)
        // We use a multiplier to ensure the transition feels complete by the time the user reaches the bottom.
        const progress = Math.min(1, scrollY / (windowHeight * 4.5));
        targetProgress.current = progress;
      }
    };

    const animate = () => {
      // Smooth lerp: current = current + (target - current) * factor
      // A factor of 0.05 creates a very smooth, lag-free but fluid transition.
      currentProgress.current += (targetProgress.current - currentProgress.current) * 0.05;

      if (containerRef.current) {
        const opacity = 0.11; // Slightly stronger tint while keeping the black theme dominant

        // Interpolate between Red/Green and Blue/Purple
        // Top: rgba(220, 38, 38, 0.08) [Red] and rgba(16, 185, 129, 0.08] [Green]
        // Bottom: rgba(59, 130, 246, 0.08] [Blue] and rgba(168, 85, 247, 0.08] [Purple]

        const r = Math.round(220 * (1 - currentProgress.current) + 59 * currentProgress.current);
        const g = Math.round(185 * (1 - currentProgress.current) + 130 * currentProgress.current);
        const b = Math.round(38 * (1 - currentProgress.current) + 246 * currentProgress.current);

        // Since we want a "wash", we will apply a composite of the two primary "moods".
        // For a wash effect, we will apply a complex radial gradient that shifts.

        const style = {
          background: `radial-gradient(circle at 50% ${50 - (currentProgress.current * 40)}%,
            rgba(${r}, ${g}, ${b}, ${opacity}) 0%,
            transparent 70%)`,
          transform: `translateY(-${currentProgress.current * 10}%)`, // Very subtle movement
        };

        // Optimization: We might only want to update the style if it changes significantly
        // but for simplicity in this loop, we apply it.
        // In a production app, we might use a CSS variable and just update that.

        // To keep it simple and performant, we use a CSS variable to avoid constant style object churn.
        document.documentElement.style.setProperty('--ambient-glow', `radial-gradient(circle at 50% 50%, rgba(${r}, ${g}, ${b}, ${opacity}) 0%, transparent 70%)`);
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      if (requestRef.current !== null) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Initial style to prevent flash
  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: 'var(--ambient-glow, radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.08) 0%, transparent 70%))',
      }}
    />
  );
}
