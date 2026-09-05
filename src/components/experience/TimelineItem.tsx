"use client";

import React, { useRef, useEffect, useState } from "react";
import { ExperienceItem as ExpType } from "@/data/experience";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "@/lib/gsap";

interface TimelineItemProps {
  item: ExpType;
  index: number;
}

export default function TimelineItem({ item, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;
  const itemRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const node = itemRef.current;
    if (!node) return;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 65%",
      end: "bottom 35%",
      onEnter: () => setIsActive(true),
      onLeaveBack: () => setIsActive(false),
    });

    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={itemRef}
      className="relative w-full flex items-center mb-28 sm:mb-36 lg:mb-44 last:mb-0"
    >
      {/* Central Interactive Dot */}
      <div
        className={cn(
          "absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-500 z-30",
          isActive
            ? "bg-thr border-sec shadow-[0_0_15px_#00F5A0] scale-125"
            : "bg-sec border-sec/30 scale-100"
        )}
      />

      {/* Content Container */}
      <div
        className={cn(
          "relative w-full pl-12 md:pl-0 md:w-[45%]",
          isEven
            ? "md:text-right md:pr-16"
            : "md:text-left md:pl-16 md:ml-auto"
        )}
      >
        {/* Date Tag */}
        <div
          className={cn(
            "text-xs font-mono uppercase tracking-widest mb-2 transition-colors duration-300",
            isActive ? "text-sec font-semibold" : "text-sec/50"
          )}
        >
          {item.period} • {item.type}
        </div>

        {/* Company Name */}
        <h3
          className={cn(
            "text-3xl sm:text-5xl lg:text-6xl font-righteous leading-tight mb-2 transition-colors duration-300",
            isActive ? "text-sec" : "text-sec/40"
          )}
        >
          {item.company}
        </h3>

        {/* Role Title */}
        <h4 className="text-lg sm:text-2xl text-sec/80 font-light mb-4">
          {item.role}
        </h4>

        {/* Deliverables Description */}
        <p className="text-sm sm:text-base text-sec/70 leading-relaxed font-light mb-5">
          {item.description}
        </p>

        {/* Tech Stack Tags */}
        <div
          className={cn(
            "flex flex-wrap gap-1.5",
            isEven ? "md:justify-end" : "md:justify-start"
          )}
        >
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-sans px-2.5 py-1 rounded-md bg-sec/5 text-sec/80 border border-sec/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
