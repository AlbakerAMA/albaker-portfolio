"use client";

import React from "react";
import PerspectiveText from "@/components/ui/PerspectiveText";
import { capabilitiesData } from "@/data/capabilities";
import { Code2, Layout, Cloud, Cpu } from "lucide-react";

export default function Capabilities() {
  const getIcon = (num: string) => {
    switch (num) {
      case "01":
        return <Code2 className="w-8 h-8 sm:w-10 sm:h-10 text-sec" />;
      case "02":
        return <Layout className="w-8 h-8 sm:w-10 sm:h-10 text-sec" />;
      case "03":
        return <Cloud className="w-8 h-8 sm:w-10 sm:h-10 text-sec" />;
      case "04":
        return <Cpu className="w-8 h-8 sm:w-10 sm:h-10 text-sec" />;
      default:
        return <Code2 className="w-8 h-8 text-sec" />;
    }
  };

  return (
    <section
      id="capabilities"
      className="relative w-full bg-main text-sec py-28 sm:py-36 lg:py-44 z-30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <div className="text-xs uppercase tracking-widest text-sec/50 mb-4">
            Capabilities & Disciplines
          </div>
          <PerspectiveText
            as="h2"
            className="text-3xl sm:text-5xl lg:text-6xl font-righteous text-sec leading-[1.1] tracking-tight"
          >
            Transforming complex systems into exceptional digital experiences through engineering rigor.
          </PerspectiveText>
        </div>

        {/* 4-Card Connected Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-sec/20">
          {capabilitiesData.map((cap) => (
            <div
              key={cap.number}
              className="group relative border-r border-b border-sec/20 p-8 sm:p-10 flex flex-col justify-between min-h-[360px] sm:min-h-[420px] bg-main hover:bg-white/70 transition-all duration-500 overflow-hidden cursor-pointer"
            >
              {/* Top Accent line on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-thr transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Header: Number & Icon */}
              <div>
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 rounded-full bg-thr/40 group-hover:bg-thr flex items-center justify-center transition-colors duration-500 shadow-sm">
                    {getIcon(cap.number)}
                  </div>
                  <span className="text-2xl sm:text-3xl font-righteous text-sec/30 group-hover:text-sec transition-colors">
                    {cap.number}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-righteous text-sec mb-4 leading-tight group-hover:text-black transition-colors">
                  {cap.title}
                </h3>
              </div>

              {/* Body: Description & Tags */}
              <div className="pt-6 border-t border-sec/10">
                <p className="text-sm sm:text-base text-sec/70 leading-relaxed mb-6 font-light">
                  {cap.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-sans px-2.5 py-1 rounded-md bg-sec/5 text-sec/80 border border-sec/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
