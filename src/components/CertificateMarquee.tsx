"use client";

import React, { useState } from 'react';
import { certificates, type Certificate } from '@/data/certificates';

export default function CertificateMarquee() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  // Duplicate certificates to ensure seamless looping
  const items = [...certificates, ...certificates];

  return (
    <div className="mobile-order-certificates relative w-full overflow-hidden border-y border-white/5 bg-[#000000] py-10" id="certificates">
      <div
        className="certificate-marquee-track flex gap-4 whitespace-nowrap"
        style={{
          animation: 'marquee 40s linear infinite',
          width: 'max-content',
        }}
      >
        {items.map((cert, i) => (
          <div
            key={`${cert.id}-${i}`}
            className="group aspect-[16/10] w-[min(72vw,360px)] shrink-0 cursor-pointer sm:w-[min(42vw,390px)]"
            onClick={() => setSelectedCert(cert)}
          >
            <div className="flex h-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] p-3 transition-all duration-150 group-hover:scale-[1.02] group-hover:border-white/30 active:scale-[0.98]">
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-[#0A0A0A] border border-white/10 p-8 rounded-3xl max-w-2xl w-full relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedCert(null)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <h2 className="text-3xl font-bold text-white mb-2">{selectedCert.title}</h2>
            <p className="text-gray-400 mb-8">{selectedCert.description}</p>
            <div className="bg-zinc-900 rounded-2xl aspect-video flex items-center justify-center border border-white/5 overflow-hidden">
              <img src={selectedCert.imageUrl} alt={selectedCert.title} className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
