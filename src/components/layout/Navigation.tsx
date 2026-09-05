"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { navItems } from "@/data/navigation";
import TextRoll from "@/components/ui/TextRoll";
import MagneticButton from "@/components/ui/MagneticButton";
import FullscreenMenu from "./FullscreenMenu";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[80] flex items-center justify-between px-6 sm:px-10 lg:px-14 py-5 transition-all duration-300 ${
          scrolled
            ? "bg-main/80 backdrop-blur-md py-4 border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        {/* Brand Emblem Logo with Photo */}
        <a
          href="#hero"
          className="group flex items-center gap-3 text-sec select-none"
          aria-label="Albaker Ahmed - Home"
        >
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-sec/20 group-hover:border-thr shadow-md transition-all duration-300 group-hover:scale-105 shrink-0 bg-sec">
            <Image
              src="/images/albaker-profile.jpg"
              alt="Albaker Ahmed Logo"
              fill
              sizes="44px"
              priority
              className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-righteous text-lg tracking-tight leading-none text-sec group-hover:text-black transition-colors">
              ALBAKER
            </span>
            <span className="hidden sm:inline-block font-sans font-medium text-[9px] tracking-[0.25em] uppercase text-sec/60 group-hover:text-thr group-hover:font-semibold transition-all mt-0.5">
              FULL-STACK & ML
            </span>
          </div>
        </a>

        {/* Right Actions */}
        <div className="flex items-center gap-6 sm:gap-8">
          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-sec/80">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-sec transition-colors"
              >
                <TextRoll hoverColor="text-sec font-semibold">
                  {item.label}
                </TextRoll>
              </a>
            ))}
          </nav>

          {/* Contact Pill Button */}
          <div className="hidden sm:block">
            <MagneticButton href="#contact" size="sm" variant="dark">
              Contact
            </MagneticButton>
          </div>

          {/* Floating Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open full menu"
            className="relative w-12 h-12 rounded-full bg-sec text-white flex flex-col items-center justify-center gap-1.5 shadow-xl hover:scale-105 hover:bg-black transition-transform duration-300 cursor-pointer border border-white/10"
          >
            <span className="w-5 h-[2px] bg-white rounded-full transition-transform duration-300" />
            <span className="w-5 h-[2px] bg-white rounded-full transition-transform duration-300" />
            <span className="w-3.5 h-[2px] bg-thr rounded-full transition-transform duration-300 self-start ml-3.5" />
          </button>
        </div>
      </header>

      {/* Fullscreen Menu Drawer */}
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
