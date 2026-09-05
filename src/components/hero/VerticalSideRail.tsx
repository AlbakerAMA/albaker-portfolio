"use client";

import React from "react";
import { personalData } from "@/data/personal";
import { FaLinkedinIn, FaWhatsapp, FaGithub } from "react-icons/fa";

export default function VerticalSideRail() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "linkedin":
        return <FaLinkedinIn className="w-4 h-4" />;
      case "whatsapp":
        return <FaWhatsapp className="w-4 h-4" />;
      case "github":
        return <FaGithub className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Left side rail (Line + Social Icons) */}
      <div className="absolute left-4 sm:left-8 lg:left-12 top-24 bottom-16 z-30 flex flex-col justify-between items-center pointer-events-auto">
        {/* Vertical Line with Top & Bottom Caps */}
        <div className="hidden md:block w-[1px] h-[35vh] bg-sec/20 relative my-auto">
          <div className="w-1.5 h-1.5 bg-sec rounded-full absolute -top-1 left-1/2 -translate-x-1/2" />
          <div className="w-1.5 h-1.5 bg-sec rounded-full absolute -bottom-1 left-1/2 -translate-x-1/2" />
        </div>

        {/* Social Icons Stack */}
        <div className="flex flex-col gap-5 text-sec/70 mt-auto pt-6">
          {personalData.socials
            .filter((s) => ["linkedin", "whatsapp", "github"].includes(s.iconName))
            .map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-sec/15 flex items-center justify-center hover:border-sec hover:bg-sec hover:text-white transition-all duration-300 hover:scale-110"
              >
                {getIcon(social.iconName)}
              </a>
            ))}
        </div>
      </div>

      {/* Right Rotated Name Watermark */}
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none text-sec/25 font-sans font-medium text-xs tracking-[0.3em] uppercase writing-mode-vertical-rl">
        {personalData.watermarkName}
      </div>
    </>
  );
}
