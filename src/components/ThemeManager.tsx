"use client";

import { useEffect } from "react";

const HERO_COLOR = "#dcdcdc";
const OTHER_COLOR = "#000000";

export default function ThemeManager() {
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("strategy");
      if (!hero) return;

      const rect = hero.getBoundingClientRect();

      // While the section is sticky at the top, rect.top will be 0.
      // Once we scroll past the 500vh container, the sticky element moves up,
      // and rect.top becomes negative.
      const isHeroVisible = rect.top >= 0;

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
