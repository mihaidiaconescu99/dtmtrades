"use client";

import { useEffect } from "react";

const HERO_COLOR = "#dcdcdc";
const OTHER_COLOR = "#000000";

export default function ThemeManager() {
  useEffect(() => {
    const updateSurfaceColor = (color: string) => {
      document.documentElement.style.setProperty("--browser-surface", color);
      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;

      let meta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
      }
      meta.content = color;
    };

    const handleScroll = () => {
      const stage = document.querySelector(".mobile-strategy-stage");
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const isHeroVisible = rect.bottom > 1 && rect.top < window.innerHeight - 1;
      updateSurfaceColor(isHeroVisible ? HERO_COLOR : OTHER_COLOR);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      updateSurfaceColor(OTHER_COLOR);
    };
  }, []);

  return null;
}
