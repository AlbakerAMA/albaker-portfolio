"use client";

import React from "react";
import { X, ArrowUpRight } from "lucide-react";
import { personalData } from "@/data/personal";
import { navItems } from "@/data/navigation";
import TextRoll from "@/components/ui/TextRoll";

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FullscreenMenu({
  isOpen,
  onClose,
}: FullscreenMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-sec text-white flex flex-col justify-between p-6 sm:p-12 lg:p-16 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full border-b border-white/10 pb-6">
        <div className="text-xs uppercase tracking-widest text-white/50">
          Navigation Menu
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-12 h-12 rounded-full border border-white/20 hover:border-thr flex items-center justify-center text-white hover:text-thr transition-all duration-300 cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto py-8">
        {/* Navigation Links (Left 7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="text-4xl sm:text-6xl lg:text-7xl font-righteous hover:text-thr transition-colors duration-300 flex items-center gap-4 group"
            >
              <span className="text-sm font-sans font-light text-white/40 group-hover:text-thr">
                0{index + 1}
              </span>
              <TextRoll hoverColor="text-thr">{item.label}</TextRoll>
            </a>
          ))}
          <a
            href="#contact"
            onClick={onClose}
            className="text-4xl sm:text-6xl lg:text-7xl font-righteous text-thr hover:text-white transition-colors duration-300 flex items-center gap-4 group"
          >
            <span className="text-sm font-sans font-light text-white/40 group-hover:text-white">
              06
            </span>
            <TextRoll hoverColor="text-white">Contact</TextRoll>
          </a>
        </div>

        {/* Info & Socials (Right 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12 gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">
              Location & Timezone
            </p>
            <p className="text-xl sm:text-2xl font-light text-white/90">
              {personalData.location}
            </p>
            <p className="text-sm text-thr mt-1">GMT+2 (Egypt Standard Time)</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">
              Direct Contact
            </p>
            <a
              href={`mailto:${personalData.email}`}
              className="block text-lg text-white hover:text-thr transition-colors"
            >
              {personalData.email}
            </a>
            <a
              href={personalData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-lg text-white hover:text-thr transition-colors mt-1"
            >
              {personalData.phone}
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-3">
              Social Profiles
            </p>
            <div className="flex flex-wrap gap-4">
              {personalData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-white/70 hover:text-thr transition-colors border border-white/10 hover:border-thr/40 rounded-full px-4 py-1.5"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-2">
        <p>© 2025 Albaker Ahmed. Handcrafted with Next.js & GSAP.</p>
        <p className="text-thr">Ready for new challenges</p>
      </div>
    </div>
  );
}
