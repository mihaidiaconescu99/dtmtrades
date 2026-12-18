"use client";
import React from "react";
import { traders } from "@/data/traders";

export default function TradersSection() {
  return (
    <section className="mobile-order-traders mx-auto max-w-6xl px-4 pb-24 pt-16">
      <h2 className="mb-12 text-center text-2xl font-semibold text-white md:text-3xl">
        Certified Traders Using the IFVG Strategy
      </h2>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {traders.map((trader) => (
          <div key={trader.id} className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={trader.image}
                alt={trader.name}
                className="w-24 h-24 rounded-full object-cover border border-zinc-800"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "data:image/svg+xml;charset=utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'><rect width='96' height='96' fill='%231a1a1a'/><text x='50%' y='50%' text-anchor='middle' fill='white' fontSize='40' fontFamily='sans-serif' dy='.3em'>{trader.name.charAt(0)}</text></svg>";
                }}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-white mb-1">{trader.name}</h3>
              <div className="liquid-glass p-3 rounded-lg border-white/10">
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {trader.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
