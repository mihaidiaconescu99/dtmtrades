import StrategyHero from "@/components/strategy-hero";
import CertificateMarquee from "@/components/CertificateMarquee";
import DiscordShowcase from "@/components/DiscordShowcase";
import TradersSection from "@/components/TradersSection";
import MobileScrollCue from "@/components/MobileScrollCue";
import ThemeManager from "@/components/ThemeManager";
import PropFirmOffers from "@/components/PropFirmOffers";
import CalendarPromo from "@/components/CalendarPromo";

export default function Home() {
  return (
    <main className="home-page">
      <ThemeManager />
      <StrategyHero />
      <CertificateMarquee />
      <CalendarPromo />
      <PropFirmOffers />
      <DiscordShowcase />
      <TradersSection />
      <MobileScrollCue />
    </main>
  );
}
