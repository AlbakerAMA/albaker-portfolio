"use client";

import React, { useEffect, useRef } from "react";
import VerticalSideRail from "./VerticalSideRail";
import { personalData } from "@/data/personal";
import { gsap } from "@/lib/gsap";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLHeadingElement>(null);
  const titleLine2Ref = useRef<HTMLHeadingElement>(null);
  const titleLine3Ref = useRef<HTMLHeadingElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        [titleLine1Ref.current, titleLine2Ref.current, titleLine3Ref.current],
        {
          y: "120%",
          opacity: 0,
        },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          stagger: 0.18,
          delay: 0.2,
        }
      ).fromTo(
        scrollIndicatorRef.current,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.4"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full h-screen min-h-[680px] flex items-center justify-center bg-main overflow-hidden z-20 pt-16 sm:pt-0"
    >
      {/* Side Rail & Rotated Watermark */}
      <VerticalSideRail />

      {/* Main Center Typographic Block */}
      <div className="relative z-20 flex flex-col items-center justify-center text-sec px-4 max-w-6xl mx-auto -mt-10 sm:-mt-6">
        {/* Line 1: Greeting */}
        <div className="overflow-hidden pb-1 mb-1 sm:mb-2">
          <h2
            ref={titleLine1Ref}
            className="font-sans text-base sm:text-xl md:text-2xl font-medium tracking-wide text-sec/80 text-center will-change-transform"
          >
            Hi! I’m {personalData.firstName}
          </h2>
        </div>

        {/* Line 2: Role 1 */}
        <div className="overflow-hidden pb-2">
          <h1
            ref={titleLine2Ref}
            className="font-righteous text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] tracking-tight text-center leading-[0.95] text-sec will-change-transform"
          >
            {personalData.heroSubtitles[0]}
          </h1>
        </div>

        {/* Line 3: Role 2 */}
        <div className="overflow-hidden pb-2">
          <h1
            ref={titleLine3Ref}
            className="font-righteous text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] tracking-tight text-center leading-[0.95] text-sec/90 will-change-transform"
          >
            {personalData.heroSubtitles[1]}
          </h1>
        </div>

        {/* Subtitle statement */}
        <p className="mt-6 text-sm sm:text-base md:text-lg text-sec/60 max-w-xl text-center font-light leading-relaxed">
          Turning complex constraints into intuitive, high-performance systems and intelligent digital products.
        </p>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={() => {
          const aboutSection = document.getElementById("about");
          aboutSection?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[11px] sm:text-xs font-sans font-medium uppercase tracking-[0.35em] text-sec/60 group-hover:text-sec transition-colors">
          scroll down
        </span>
        <ChevronDown className="w-4 h-4 text-sec/40 animate-bounce group-hover:text-sec transition-colors" />
      </div>
    </section>
  );
}
