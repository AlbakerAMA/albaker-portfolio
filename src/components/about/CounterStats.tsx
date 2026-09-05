"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

interface CounterProps {
  target: number;
  suffix?: string;
  label: string;
}

export function CounterItem({ target, suffix = "+", label }: CounterProps) {
  const [count, setCount] = useState(0);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = itemRef.current;
    if (!node) return;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 85%",
      once: true,
      onEnter: () => {
        const duration = 1800;
        const steps = 40;
        const stepTime = duration / steps;
        let current = 0;
        const increment = target / steps;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, stepTime);
      },
    });

    return () => trigger.kill();
  }, [target]);

  return (
    <div ref={itemRef} className="border-t border-white/20 pt-6 sm:pt-8">
      <p className="text-xs sm:text-sm uppercase tracking-widest text-white/50 mb-3 sm:mb-4">
        {label}
      </p>
      <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-righteous font-bold text-white tracking-tight">
        {count}
        <span className="text-thr">{suffix}</span>
      </div>
    </div>
  );
}

export default function CounterStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 md:gap-16 max-w-5xl mx-auto w-full px-4 mt-16 sm:mt-24">
      <CounterItem target={3} suffix="+" label="YEARS OF EXPERIENCE" />
      <CounterItem target={20} suffix="+" label="PROJECTS COMPLETED" />
    </div>
  );
}
