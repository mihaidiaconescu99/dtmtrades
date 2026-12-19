export default function CalendarPromo() {
  return (
    <aside className="mobile-calendar-promo" aria-labelledby="calendar-promo-title">
      <p className="calendar-promo-eyebrow">FREE ECONOMIC CALENDAR</p>
      <h2 id="calendar-promo-title">Understand when your A+ setup<br />might not play out</h2>
      <p className="calendar-promo-copy">Full macro coverage (Forex Factory-style) paired with structural heads-ups—Opex Days, Contract Rollover Weeks, and Pre-FOMC low-liquidity alerts. Flags, not rigid rules.</p>
      <ul className="calendar-promo-list">
        <li><span>Pre-FOMC</span><span>Thinner liquidity &amp; altered volatility alerts</span></li>
        <li><span>Opex Day</span><span>Expiry &amp; positioning shifts</span></li>
        <li><span>Rollover Week</span><span>Volume transitions between contracts</span></li>
      </ul>
      <a className="calendar-promo-link !bg-white !text-black px-4 py-2 rounded-full font-bold shadow-md" href="/calendar">Open Calendar
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="inline-block ml-1"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="3" y2="14"></line><line x1="15" y1="10" x2="15" y2="14"></line><line x1="3" y1="18" x2="3" y2="22"></line><line x1="10" y1="18" x2="10" y2="22"></line><line x1="15" y1="18" x2="15" y2="22"></line><line x1="19" y1="22" x2="19" y2="16"></line></svg></a>
      <p className="calendar-promo-footnote">100% free · No paywall</p>
    </aside>
  );
}
