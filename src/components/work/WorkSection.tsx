"use client";

import React, { useState } from "react";
import PerspectiveText from "@/components/ui/PerspectiveText";
import ProjectCard from "./ProjectCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { projectsData } from "@/data/projects";

const categories = ["All", "Web", "Mobile", "SaaS", "ML"] as const;

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative w-full bg-main text-sec py-28 sm:py-36 lg:py-40 z-30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-sec/50 mb-4">
              Featured Case Studies
            </div>
            <PerspectiveText
              as="h2"
              className="text-3xl sm:text-5xl lg:text-6xl font-righteous text-sec leading-[1.1] tracking-tight"
            >
              Discover my latest work and creative solutions that bring ideas to life.
            </PerspectiveText>
          </div>

          {/* Filter Pills with Counts */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? "bg-sec text-white shadow-md"
                      : "bg-sec/5 text-sec/70 hover:bg-sec/10 border border-sec/10"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      activeCategory === cat
                        ? "bg-thr text-black font-semibold"
                        : "bg-sec/10 text-sec/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Offset Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-16">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={index % 2 === 1 ? "md:mt-12" : ""}
            >
              <ProjectCard project={project} priority={index < 2} />
            </div>
          ))}
        </div>

        {/* Bottom Action CTA */}
        <div className="mt-24 sm:mt-32 flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
          <MagneticButton
            href="https://github.com/AlbakerAMA"
            target="_blank"
            rel="noopener noreferrer"
            variant="dark"
            size="lg"
          >
            View GitHub Archive
          </MagneticButton>
          <MagneticButton href="#contact" variant="lime" size="lg">
            Discuss a Project
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
