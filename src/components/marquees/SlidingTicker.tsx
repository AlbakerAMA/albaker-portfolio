"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function SlidingTicker() {
  const phrases1 = [
    "Handcrafted Digital Solutions",
    "Driven by Passion, Built with Code",
    "Innovative Intelligent Systems",
    "Full-Stack Architecture & ML",
  ];

  const phrases2 = [
    "High-Performance Web Platforms",
    "Scalable Mobile & SaaS Products",
    "Aswan to the Global Ecosystem",
    "Engineering Beyond The Ordinary",
  ];

  return (
    <div className="relative w-full h-[260px] sm:h-[340px] overflow-hidden my-12 z-20 flex items-center justify-center pointer-events-none">
      {/* Ribbon 1: Angled rotate-3 */}
      <div className="absolute w-[120%] bg-sec text-white py-4 sm:py-6 shadow-2xl rotate-3 sm:rotate-2 border-y border-white/10 z-20">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-8 animate-marquee-left shrink-0">
            {phrases1.concat(phrases1).map((phrase, i) => (
              <div key={i} className="flex items-center gap-6 text-xl sm:text-3xl lg:text-4xl font-righteous tracking-wider">
                <span>{phrase}</span>
                <span className="text-thr text-lg">✦</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-8 animate-marquee-left shrink-0" aria-hidden="true">
            {phrases1.concat(phrases1).map((phrase, i) => (
              <div key={`dup-${i}`} className="flex items-center gap-6 text-xl sm:text-3xl lg:text-4xl font-righteous tracking-wider">
                <span>{phrase}</span>
                <span className="text-thr text-lg">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ribbon 2: Opposing angle -rotate-3 */}
      <div className="absolute w-[120%] bg-thr text-black py-4 sm:py-6 shadow-xl -rotate-3 sm:-rotate-2 border-y border-black/20 z-10">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-8 animate-marquee-right shrink-0">
            {phrases2.concat(phrases2).map((phrase, i) => (
              <div key={i} className="flex items-center gap-6 text-xl sm:text-3xl lg:text-4xl font-righteous tracking-wider">
                <span>{phrase}</span>
                <span className="text-black text-lg">★</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-8 animate-marquee-right shrink-0" aria-hidden="true">
            {phrases2.concat(phrases2).map((phrase, i) => (
              <div key={`dup-${i}`} className="flex items-center gap-6 text-xl sm:text-3xl lg:text-4xl font-righteous tracking-wider">
                <span>{phrase}</span>
                <span className="text-black text-lg">★</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
