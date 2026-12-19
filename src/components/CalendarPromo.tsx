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
      <a className="calendar-promo-link" href="/calendar">Open Calendar <span aria-hidden="true">→</span></a>
      <p className="calendar-promo-footnote">100% free · No paywall</p>
    </aside>
  );
}
