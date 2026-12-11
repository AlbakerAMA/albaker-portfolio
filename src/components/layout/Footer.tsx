"use client";

import React, { useState, useEffect } from "react";
import TextRoll from "@/components/ui/TextRoll";
import SoundToggle from "@/components/ui/SoundToggle";
import { personalData } from "@/data/personal";
import { navItems } from "@/data/navigation";
import { ArrowUpRight } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: personalData.timezone || "Africa/Kigali",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const timeStr = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setLocalTime(`${timeStr} GMT+2`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const giantChars = Array.from("ALBAKER");

  return (
    <footer
      id="contact"
      className="relative w-full bg-sec text-white pt-24 sm:pt-36 lg:pt-48 pb-10 overflow-hidden z-30"
    >
      {/* Top Concave Curve Transition */}
      <div className="overflow-hidden absolute left-1/2 -top-12 sm:-top-16 lg:-top-24 -translate-x-1/2 w-[120%] h-16 sm:h-24 lg:h-32 z-40 pointer-events-none">
        <div className="absolute left-[-10%] rounded-[50%] h-[200%] w-[120%] bg-main shadow-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-between min-h-[85vh]">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-thr font-medium">
            Contact & Collaboration
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-righteous text-white mt-2 leading-tight tracking-tight">
            Let's build something exceptional together.
          </h2>
        </div>

        {/* 2-Column Contact & Info Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start w-full mb-20">
          {/* Left: Contact Form (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <ContactForm />
          </div>

          {/* Right: Info & Quick Action Pills (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-10 w-full">
            {/* Quick Contact Action Pills */}
            <div className="flex flex-col gap-3.5">
              <span className="text-xs uppercase tracking-widest text-white/50">
                Direct Channels
              </span>
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-between gap-6 px-6 py-4 rounded-2xl border border-white/15 hover:border-thr bg-white/5 hover:bg-thr transition-all duration-300 overflow-hidden"
              >
                <div>
                  <span className="text-xs text-white/50 block group-hover:text-black/70">
                    WhatsApp Direct
                  </span>
                  <span className="text-sm sm:text-base font-medium text-white group-hover:text-black transition-colors">
                    {personalData.phone}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-thr group-hover:text-black transition-colors shrink-0" />
              </a>

              <a
                href={`mailto:${personalData.email}`}
                className="group relative inline-flex items-center justify-between gap-6 px-6 py-4 rounded-2xl border border-white/15 hover:border-white bg-white/5 hover:bg-white transition-all duration-300 overflow-hidden"
              >
                <div>
                  <span className="text-xs text-white/50 block group-hover:text-black/70">
                    Email Inbox
                  </span>
                  <span className="text-sm sm:text-base font-medium text-white group-hover:text-black transition-colors">
                    {personalData.email}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors shrink-0" />
              </a>
            </div>

            {/* Info Grid (Navigation, Socials, Local Time, Edition) */}
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/10">
              {/* Column 1: Navigation */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  NAVIGATION
                </span>
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="text-sm text-white/80 hover:text-thr transition-colors"
                    >
                      <TextRoll hoverColor="text-thr">{item.label}</TextRoll>
                    </a>
                  ))}
                </div>
              </div>

              {/* Column 2: Social Profiles */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  SOCIALS
                </span>
                <div className="flex flex-col gap-2">
                  {personalData.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/80 hover:text-thr transition-colors inline-flex items-center gap-1"
                    >
                      <TextRoll hoverColor="text-thr">{social.label}</TextRoll>
                    </a>
                  ))}
                </div>
              </div>

              {/* Column 3: Local Time */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  LOCAL TIME
                </span>
                <p className="text-sm font-mono text-white/90">
                  {localTime || "12:00:00 PM"}
                </p>
                <p className="text-xs text-thr">Kigali, Rwanda</p>
              </div>

              {/* Column 4: Edition */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-widest text-white/40">
                  STATUS
                </span>
                <p className="text-sm text-white/90">Available for Work</p>
                <p className="text-xs text-white/40">Next.js 15 & GSAP</p>
              </div>
            </div>
          </div>
        </div>

        {/* Giant Typographic Wordmark at Bottom */}
        <div className="relative w-full overflow-hidden flex justify-center items-end select-none mt-auto pt-10">
          <h2 className="font-righteous text-[18vw] leading-[0.75] tracking-tight text-white/90 hover:text-thr transition-colors duration-700 flex justify-center w-full">
            {giantChars.map((char, index) => (
              <span
                key={index}
                className="inline-block hover:-translate-y-4 hover:text-thr transition-all duration-300"
              >
                {char}
              </span>
            ))}
          </h2>
        </div>

        {/* Copyright sub-bar */}
        <div className="border-t border-white/10 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-3">
          <p>© {new Date().getFullYear()} Albaker Ahmed. All rights reserved.</p>
          <p className="text-white/60">Designed & Engineered for Performance</p>
        </div>
      </div>

      {/* Floating Ambient Sound Toggle */}
      <SoundToggle />
    </footer>
  );
}
