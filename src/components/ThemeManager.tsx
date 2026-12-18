"use client";

import { useEffect } from "react";

const HERO_COLOR = "#dcdcdc";
const OTHER_COLOR = "#000000";

export default function ThemeManager() {
  useEffect(() => {
    const handleScroll = () => {
      // We use the sticky stage's position to determine the transition.
      // While the stage is 'sticky top-0', its top will be 0 (or very close).
      // Once the user scrolls past the 500vh section, the stage will move up.
      const stage = document.querySelector(".mobile-strategy-stage");
      if (!stage) return;

      const rect = stage.getBoundingClientRect();

      // If the sticky stage is still at the top (or just above the fold), we are in the Hero experience.
      // We allow a small buffer (10px) for sub-pixel rendering differences.
      const isHeroVisible = rect.top >= -10;

      if (isHeroVisible) {
        document.body.style.backgroundColor = HERO_COLOR;
        updateThemeColor(HERO_COLOR);
      } else {
        document.body.style.backgroundColor = OTHER_COLOR;
        updateThemeColor(OTHER_COLOR);
      }
    };

    const updateThemeColor = (color: string) => {
      let meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = "theme-color";
        document.head.appendChild(meta);
      }
      meta.content = color;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial call
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
