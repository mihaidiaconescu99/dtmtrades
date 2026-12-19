"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Gift, X } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/dtm_trades_nq?jplx=MTJsc2c2NDEwOTMwcw%3D%3D&utm_source=qr";

export default function GiveawayToast() {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767.98px)").matches) return;
    if (sessionStorage.getItem("dtm-giveaway-toast-dismissed") === "1") return;

    const unlockAudio = () => {
      try {
        const AudioContextConstructor = window.AudioContext;
        if (!AudioContextConstructor) return;
        const context = audioContextRef.current ?? new AudioContextConstructor();
        audioContextRef.current = context;
        if (context.state === "suspended") void context.resume().catch(() => undefined);
      } catch {
        // The visual notification still appears if Web Audio is unavailable.
      }
    };

    const playChime = () => {
      const context = audioContextRef.current;
      if (!context || context.state !== "running") return;

      const now = context.currentTime;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      gain.connect(context.destination);

      const tone = context.createOscillator();
      tone.type = "sine";
      tone.frequency.setValueAtTime(784, now);
      tone.frequency.setValueAtTime(1046.5, now + 0.09);
      tone.connect(gain);
      tone.start(now);
      tone.stop(now + 0.25);
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
    window.addEventListener("touchstart", unlockAudio, { once: true, passive: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    const timer = window.setTimeout(() => {
      setVisible(true);
      playChime();
    }, 3000);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      void audioContextRef.current?.close();
    };
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("dtm-giveaway-toast-dismissed", "1");
    setDismissed(true);
  };

  if (dismissed || !visible) return null;

  return (
    <aside className="giveaway-toast" role="status" aria-live="polite">
      <div className="giveaway-toast-glass">
        <div className="giveaway-toast-icon" aria-hidden="true"><Gift size={18} strokeWidth={1.7} /></div>
        <div className="giveaway-toast-copy">
          <span className="giveaway-toast-eyebrow">DTM TRADES</span>
          <h2>Giveaways are coming</h2>
          <p>Want to enter? Follow <strong>@dtm_trades_nq</strong> on Instagram. We’ll share the details there.</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="giveaway-toast-link">
            Follow on Instagram <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <button type="button" aria-label="Dismiss giveaway notification" onClick={dismiss} className="giveaway-toast-dismiss">
          <X size={15} />
        </button>
      </div>
    </aside>
  );
}
