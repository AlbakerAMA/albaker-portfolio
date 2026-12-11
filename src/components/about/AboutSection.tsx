"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import PerspectiveText from "@/components/ui/PerspectiveText";
import MagneticButton from "@/components/ui/MagneticButton";
import CounterStats from "./CounterStats";
import AnimatedCurveLine from "./AnimatedCurveLine";
import { personalData } from "@/data/personal";
import { ArrowDown, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);
  const photoImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const photo = photoImageRef.current;
    const container = photoContainerRef.current;
    if (!photo || !container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
      onUpdate: (self) => {
        gsap.to(photo, {
          y: (self.progress - 0.5) * -80,
          scale: 1 + (1 - self.progress) * 0.1,
          overwrite: "auto",
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-sec text-white py-24 sm:py-32 lg:py-40 z-30 overflow-hidden"
    >
      {/* Top Convex Circular Transition Curve */}
      <div className="overflow-hidden absolute left-1/2 -top-10 sm:-top-14 lg:-top-20 -translate-x-1/2 w-full h-12 sm:h-20 lg:h-28 z-40 pointer-events-none">
        <div className="absolute right-[-10%] rounded-[50%] h-[200%] w-[120%] bg-sec shadow-2xl" />
      </div>

      {/* Background Animated Tracing Line */}
      <AnimatedCurveLine />

      {/* Main Container */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col items-center">
        {/* Section Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs uppercase tracking-widest text-thr mb-8 sm:mb-12">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Story & Foundation</span>
        </div>

        {/* 3D Perspective Word Rollup (Main Narrative Headline) */}
        <PerspectiveText
          as="h2"
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-righteous text-center max-w-5xl leading-[1.15] tracking-tight mb-8"
        >
          {personalData.narrative.heroStatement}
        </PerspectiveText>

        {/* Secondary Subtitle */}
        <PerspectiveText
          as="p"
          className="text-base sm:text-xl lg:text-2xl text-white/70 text-center max-w-3xl font-light leading-relaxed mb-12"
          delay={0.15}
        >
          {personalData.narrative.storyParagraphs[0]}
        </PerspectiveText>

        {/* CTA Magnetic Button */}
        <div className="mb-20 sm:mb-28">
          <MagneticButton
            href={personalData.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="lime"
          >
            Download Curriculum Vitae
          </MagneticButton>
        </div>

        {/* Divider Sub-Bar */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm uppercase tracking-widest text-white/40 pb-4 border-b border-white/15 mb-16">
          <div className="flex items-center gap-2">
            <ArrowDown className="w-4 h-4 text-thr animate-bounce" />
            <span>Scroll to Explore</span>
          </div>
          <span>Aswan to Kigali to Global Stage</span>
        </div>

        {/* Editorial Monochrome Portrait with Parallax */}
        <div
          ref={photoContainerRef}
          className="relative w-full max-w-4xl h-[420px] sm:h-[580px] lg:h-[680px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl mb-24 bg-black group"
        >
          <Image
            ref={photoImageRef as any}
            src="/images/albaker-profile.jpg"
            alt="Albaker Ahmed"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover object-top contrast-110 brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Subtle cinematic gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-sec via-transparent to-transparent opacity-80" />

          {/* Floating portrait badge */}
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-20">
            <span className="text-xs uppercase tracking-widest text-thr font-medium">
              Kigali, Rwanda
            </span>
            <h3 className="text-xl sm:text-3xl font-righteous text-white mt-1">
              Albaker Ahmed
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light">
              Full Stack & ML Systems
            </p>
          </div>
        </div>

        {/* Two-Column Philosophy Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 w-full items-start">
          <div className="lg:col-span-6">
            <PerspectiveText
              as="h3"
              className="text-2xl sm:text-4xl md:text-5xl font-righteous leading-tight tracking-tight text-white"
            >
              {personalData.narrative.philosophyTitle}
            </PerspectiveText>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6 text-base sm:text-lg text-white/70 font-light leading-relaxed">
            <p>{personalData.narrative.philosophyDescription}</p>
            <p>{personalData.narrative.storyParagraphs[1]}</p>
          </div>
        </div>

        {/* Counter Statistics */}
        <CounterStats />
      </div>
    </section>
  );
}
