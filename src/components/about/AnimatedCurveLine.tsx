"use client";

import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function AnimatedCurveLine() {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 70%",
      end: "bottom 30%",
      scrub: 1.2,
      onUpdate: (self) => {
        const draw = length * (1 - self.progress);
        gsap.to(path, {
          strokeDashoffset: draw,
          overwrite: "auto",
          duration: 0.1,
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10 opacity-60"
    >
      <svg
        viewBox="0 0 1440 2400"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          ref={pathRef}
          d="M 1400 50 C 1100 200, 400 400, 200 800 C 50 1100, 900 1300, 1200 1600 C 1450 1850, 400 2100, 100 2350"
          stroke="#00F5A0"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
