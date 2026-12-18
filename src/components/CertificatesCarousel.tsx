"use client";

import React, { useState, useRef, useEffect } from 'react';
import { certificates, type Certificate } from '@/data/certificates';

export default function CertificatesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  const next = () => {
    if (currentIndex < certificates.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setIsAnimating(false);
      }, 200);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(prev => prev - 1);
        setIsAnimating(false);
      }, 200);
    }
  };

  const handleSelect = (cert: Certificate) => {
    setSelectedCert(cert);
  };

  return (
    <section id="certificates" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mb-4 text-white tracking-tight">Certifications</h2>
        <p className="text-gray-400 max-w-2xl">
          Validating our commitment to elite standards and rigorous trading methodologies.
        </p>
      </div>

      <div className="relative group">
        {/* Carousel Container */}
        <div
          className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-8 transition-all duration-300"
          style={{ height: '450px' }}
        >
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              width: `${certificates.length * 100}%`
            }}
          >
            {certificates.map((cert, i) => (
              <div
                key={cert.id}
                className="w-full px-4 shrink-0"
                style={{ minWidth: '100%' }}
              >
                <div
                  className="bg-zinc-900/50 border border-white/5 p-8 rounded-2xl h-full flex flex-col justify-between group-hover:border-white/20 transition-colors"
                  onClick={() => handleSelect(cert)}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest text-white/70 border border-white/10">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{cert.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{cert.description}</p>
                  </div>
                  <div className="mt-8">
                    <button
                      className="text-sm font-bold text-white border-b border-white/20 pb-1 hover:border-white transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(cert);
                      }}
                    >
                      View Certificate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 flex flex-col gap-2">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-black border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-200"
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 flex flex-col gap-2">
          <button
            onClick={next}
            className="p-3 rounded-full bg-black border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-200"
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-2xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white/50 hover:text-white"
              onClick={() => setSelectedCert(null)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <h2 className="text-3xl font-bold text-white mb-2">{selectedCert.title}</h2>
            <p className="text-gray-400 mb-8">{selectedCert.description}</p>
            <div className="bg-zinc-800 rounded-2xl aspect-video flex items-center justify-center border border-white/5 overflow-hidden">
              <img src={selectedCert.imageUrl} alt={selectedCert.title} className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
