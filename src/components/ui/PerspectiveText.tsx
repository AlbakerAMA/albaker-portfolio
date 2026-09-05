"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface PerspectiveTextProps {
  children: string;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}

export default function PerspectiveText({
  children,
  className,
  wordClassName,
  stagger = 0.025,
  delay = 0,
  as: Component = "div",
}: PerspectiveTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const words = node.querySelectorAll(".perspective-word");

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          words,
          {
            opacity: 0,
            y: "115%",
            rotateX: -80,
            transformOrigin: "bottom center",
          },
          {
            opacity: 1,
            y: "0%",
            rotateX: 0,
            duration: 0.9,
            stagger: stagger,
            delay: delay,
            ease: "power3.out",
          }
        );
      },
    });

    return () => {
      trigger.kill();
    };
  }, [stagger, delay]);

  const words = children.split(" ");

  return (
    <Component
      ref={containerRef as any}
      className={cn("leading-tight", className)}
      style={{ perspective: "1000px" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden mr-[0.3em] align-top"
          style={{ clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)" }}
        >
          <span
            className={cn(
              "perspective-word inline-block will-change-transform",
              wordClassName
            )}
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "bottom center",
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Component>
  );
}
