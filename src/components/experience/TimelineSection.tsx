"use client";

import React, { useRef, useEffect } from "react";
import PerspectiveText from "@/components/ui/PerspectiveText";
import TimelineItem from "./TimelineItem";
import { experienceData } from "@/data/experience";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 70%",
      end: "bottom 80%",
      scrub: 1.2,
      onUpdate: (self) => {
        gsap.to(progressLine, {
          height: `${self.progress * 100}%`,
          duration: 0.1,
          overwrite: "auto",
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-main text-sec py-28 sm:py-36 lg:py-44 z-30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28">
          <div className="text-xs uppercase tracking-widest text-sec/50 mb-3">
            Career Journey & Experience
          </div>
          <PerspectiveText
            as="h2"
            className="text-3xl sm:text-5xl lg:text-6xl font-righteous text-sec leading-[1.1] tracking-tight"
          >
            Explore my journey and the technologies that define my craft.
          </PerspectiveText>
        </div>

        {/* Timeline Track Container */}
        <div ref={containerRef} className="relative w-full">
          {/* Static Background Guide Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-sec/15" />

          {/* Active Glowing Progress Line */}
          <div
            ref={progressLineRef}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] -translate-x-1/2 bg-thr shadow-[0_0_15px_#00F5A0] z-20 origin-top h-0"
          />

          {/* Timeline Items */}
          <div className="relative z-30 pt-4">
            {experienceData.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
