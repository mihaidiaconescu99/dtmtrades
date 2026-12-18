import StrategyHero from "@/components/strategy-hero";
import CertificateMarquee from "@/components/CertificateMarquee";
import DiscordShowcase from "@/components/DiscordShowcase";
import TradersSection from "@/components/TradersSection";
import MobileScrollCue from "@/components/MobileScrollCue";

export default function Home() {
  return (
    <main className="home-page">
      <StrategyHero />
      <CertificateMarquee />
      <DiscordShowcase />
      <TradersSection />
      <MobileScrollCue />
    </main>
  );
}
