"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { ExternalLink, Github, Apple, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const titleChars = Array.from(project.title);

  return (
    <div
      className="group flex flex-col w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Header Label */}
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-righteous text-sec group-hover:text-black transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-sec/60 font-light mt-0.5">
            {project.subtitle} • {project.category}
          </p>
        </div>
        <span className="text-xs font-mono text-sec/40">{project.year}</span>
      </div>

      {/* Main Image Container */}
      <a
        href={project.liveUrl || project.appStoreUrl || project.githubUrl || "#"}
        target={project.liveUrl || project.appStoreUrl || project.githubUrl ? "_blank" : "_self"}
        rel="noopener noreferrer"
        className="block relative overflow-hidden aspect-[4/3] rounded-2xl bg-sec/5 border border-sec/10 shadow-lg cursor-pointer"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Dark Scrim overlay on hover */}
        <div
          className={cn(
            "absolute inset-0 bg-sec/80 backdrop-blur-[2px] transition-opacity duration-500 pointer-events-none flex items-center justify-center p-6 text-center",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          {/* Centered lime title staggered reveal */}
          <div className="flex flex-wrap justify-center gap-x-[1px]">
            {titleChars.map((char, index) => (
              <span
                key={index}
                className={cn(
                  "inline-block text-thr text-2xl sm:text-4xl md:text-5xl font-righteous transition-all duration-500",
                  isHovered
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                )}
                style={{
                  transitionDelay: `${index * 25}ms`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        </div>
      </a>

      {/* Description & Tech Tags */}
      <div className="pt-4 flex flex-col gap-3">
        <p className="text-xs sm:text-sm text-sec/70 font-light leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between pt-1">
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 max-w-[75%]">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-sans px-2 py-0.5 rounded bg-sec/5 text-sec/70 border border-sec/10"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Demonstration"
                aria-label={`View live demo of ${project.title}`}
                className="w-8 h-8 rounded-full border border-sec/15 hover:border-sec hover:bg-sec hover:text-white flex items-center justify-center transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Repository"
                aria-label={`View source code of ${project.title}`}
                className="w-8 h-8 rounded-full border border-sec/15 hover:border-sec hover:bg-sec hover:text-white flex items-center justify-center transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Apple App Store"
                aria-label={`Download ${project.title} on App Store`}
                className="w-8 h-8 rounded-full border border-sec/15 hover:border-sec hover:bg-sec hover:text-white flex items-center justify-center transition-colors"
              >
                <Apple className="w-3.5 h-3.5" />
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Google Play Store"
                aria-label={`Download ${project.title} on Google Play`}
                className="w-8 h-8 rounded-full border border-sec/15 hover:border-sec hover:bg-sec hover:text-white flex items-center justify-center transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
