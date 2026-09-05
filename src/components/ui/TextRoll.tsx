"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TextRollProps {
  children: string;
  className?: string;
  hoverColor?: string;
}

export default function TextRoll({
  children,
  className,
  hoverColor,
}: TextRollProps) {
  const characters = Array.from(children);

  return (
    <span
      className={cn(
        "group relative inline-flex overflow-hidden cursor-pointer select-none leading-tight",
        className
      )}
    >
      {/* Primary line: translates up on hover */}
      <span className="inline-flex">
        {characters.map((char, index) => (
          <span
            key={index}
            className="inline-block whitespace-pre transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${index * 15}ms` }}
          >
            {char}
          </span>
        ))}
      </span>

      {/* Secondary line: translates in from bottom on hover */}
      <span className="absolute inset-0 inline-flex" aria-hidden="true">
        {characters.map((char, index) => (
          <span
            key={index}
            className={cn(
              "inline-block whitespace-pre transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0",
              hoverColor
            )}
            style={{ transitionDelay: `${index * 15}ms` }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
