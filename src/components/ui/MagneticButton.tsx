"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import TextRoll from "./TextRoll";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

interface MagneticButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "dark" | "light" | "lime";
  size?: "sm" | "md" | "lg";
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "dark",
  size = "md",
  target,
  rel,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(node, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const node = containerRef.current;
    if (!node) return;
    gsap.to(node, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.4)",
    });
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const circleSize = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const isDark = variant === "dark";
  const isLime = variant === "lime";

  const content = (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative inline-flex items-center gap-2 cursor-pointer select-none",
        className
      )}
    >
      {/* Main Pill */}
      <div
        className={cn(
          "relative inline-flex items-center justify-center font-medium rounded-full overflow-hidden transition-all duration-300",
          sizeStyles[size],
          isDark
            ? "bg-sec text-white border border-white/10 hover:border-white/40"
            : isLime
            ? "bg-thr text-black font-semibold shadow-lg shadow-thr/20"
            : "bg-white text-sec border border-black/10 hover:border-black/30"
        )}
      >
        {/* Animated fill wipe on hover */}
        <div
          className={cn(
            "absolute inset-0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] origin-left",
            isDark ? "bg-white" : isLime ? "bg-black" : "bg-sec"
          )}
        />

        {/* Text */}
        <span
          className={cn(
            "relative z-10 transition-colors duration-300",
            isDark
              ? "group-hover:text-sec"
              : isLime
              ? "group-hover:text-white"
              : "group-hover:text-white"
          )}
        >
          <TextRoll>{children}</TextRoll>
        </span>
      </div>

      {/* Circle Icon Disc */}
      <div
        className={cn(
          "relative rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 shrink-0",
          circleSize[size],
          isDark
            ? "bg-sec text-white border border-white/10"
            : isLime
            ? "bg-thr text-black"
            : "bg-white text-sec border border-black/10"
        )}
      >
        {/* Wipe fill in disc */}
        <div
          className={cn(
            "absolute inset-0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] origin-left delay-75",
            isDark ? "bg-white" : isLime ? "bg-black" : "bg-sec"
          )}
        />

        {/* Primary Arrow: translates up-right */}
        <ArrowUpRight
          className={cn(
            "w-4 h-4 transition-all duration-300 transform translate-x-0 translate-y-0 opacity-100 group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0",
            isDark ? "text-white" : isLime ? "text-black" : "text-sec"
          )}
        />

        {/* Secondary Arrow: translates in from bottom-left */}
        <ArrowUpRight
          className={cn(
            "w-4 h-4 absolute transition-all duration-300 transform -translate-x-4 translate-y-4 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 z-10",
            isDark ? "text-sec" : isLime ? "text-thr" : "text-white"
          )}
        />
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {content}
    </button>
  );
}
