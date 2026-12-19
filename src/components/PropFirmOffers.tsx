"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

const firms = [
  { id: "funded-futures-family", name: "Funded Futures Family", image: "/prop-firms/funded-futures-family.jpeg", url: "https://www.fundedfuturesfamily.com/" },
  { id: "fundednext", name: "FundedNext", image: "/prop-firms/fundednext.jpeg", url: "https://fundednext.com/" },
  { id: "vest-markets", name: "Vest Markets", image: "/prop-firms/vest-markets.jpeg", url: "https://www.vestmarkets.com/" },
  { id: "apex-trader-funding", name: "Apex Trader Funding", image: "/prop-firms/apex-trader-funding.jpeg", url: "https://apextraderfunding.com/" },
  { id: "lucid-trading", name: "Lucid Trading", image: "/prop-firms/lucid-trading.jpeg", url: "https://lucidtrading.com/" },
  { id: "tradeify-futures", name: "Tradeify Futures", image: "/prop-firms/tradeify-futures.jpeg", url: "https://tradeify.co/" },
];

export default function PropFirmOffers() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let previousY = window.scrollY;
    let previousTime = performance.now();
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const getCards = () => document.querySelectorAll<HTMLElement>(".prop-firm-card");

    const idleTimer = setInterval(() => {
      getCards().forEach((card) => {
        const tiltRange = window.matchMedia("(max-width: 767.98px)").matches ? 1.25 : 4.5;
        const randomTilt = () => (Math.random() * 2 - 1) * tiltRange;
        card.style.setProperty("--idle-tilt-x", `${randomTilt().toFixed(2)}deg`);
        card.style.setProperty("--idle-tilt-y", `${randomTilt().toFixed(2)}deg`);
      });
    }, 850);

    const handleScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const elapsed = Math.max(now - previousTime, 16);
      const delta = y - previousY;
      const speed = Math.max(-14, Math.min(14, (delta / elapsed) * 0.22));
      previousY = y;
      previousTime = now;

      if (delta === 0) return;
      const direction = delta > 0 ? -1 : 1;
      const mobile = window.matchMedia("(max-width: 767.98px)").matches;
      const tilt = direction * (mobile ? 1.5 : 8 + Math.min(Math.abs(speed), 8) * 1.5);
      const cards = getCards();
      cards.forEach((card, index) => {
        card.classList.add("is-scroll-tilting");
        card.style.setProperty("--tilt-x", `${tilt.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(speed * (mobile ? 0.04 : 0.1)).toFixed(2)}deg`);
      });
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        cards.forEach((card) => {
          card.classList.remove("is-scroll-tilting");
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        });
      }, 120);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(idleTimer);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, []);

  const copyCode = async (id: string) => {
    try {
      await navigator.clipboard.writeText("DTM");
      setCopiedId(id);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopiedId(null), 1400);
    } catch (error) {
      console.error("Could not copy discount code:", error);
    }
  };

  return (
    <section className="mobile-order-prop-firms prop-firm-offers" aria-labelledby="prop-firm-offers-title">
      <header className="prop-firm-offers-heading">
        <p>PARTNER FIRMS</p>
        <h2 id="prop-firm-offers-title">Find your next edge</h2>
        <span>Use code DTM when you join.</span>
      </header>
      <div className="prop-firm-grid">
        {firms.map((firm) => {
          return (
            <article className="prop-firm-card-perspective" key={firm.id}>
              <div
                className="prop-firm-card"
                onMouseMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                  const tiltX = -y * 32;
                  const tiltY = x * 32;
                  event.currentTarget.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
                  event.currentTarget.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
                  event.currentTarget.classList.add("is-tilting");
                }}
                onMouseLeave={(event) => {
                  const card = event.currentTarget;
                  card.classList.remove("is-tilting");
                  card.style.setProperty("--tilt-x", "0deg");
                  card.style.setProperty("--tilt-y", "0deg");
                }}
                style={{ "--tilt-x": "0deg", "--tilt-y": "0deg" } as React.CSSProperties}
              >
                <div className="prop-firm-card-back" aria-hidden="true" />
                <div className="prop-firm-card-edge prop-firm-card-edge-right" aria-hidden="true" />
                <div className="prop-firm-card-edge prop-firm-card-edge-bottom" aria-hidden="true" />
                <div className="prop-firm-card-front">
                  <img src={firm.image} alt={firm.name} loading="lazy" />
                  <div className="prop-firm-card-actions">
                    <a
                      href={firm.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prop-firm-site-button"
                      aria-label={`Open ${firm.name} website in a new tab`}
                      title={`Visit ${firm.name}`}
                    >
                      <ExternalLink size={17} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className={`prop-firm-copy-button ${copiedId === firm.id ? "is-copied" : ""}`}
                      onClick={() => void copyCode(firm.id)}
                      aria-label={copiedId === firm.id ? "Discount code DTM copied" : "Copy discount code DTM"}
                    >
                      <span className="prop-firm-copy-label">{copiedId === firm.id ? "Copied" : "Use Code"}</span>
                      <span className="prop-firm-code-badge">
                        <strong>DTM</strong>
                        {copiedId === firm.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
