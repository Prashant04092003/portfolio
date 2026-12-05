"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { Slideshow, type CarouselSlideItem } from "./Slideshow";
import { SlideVisual } from "./SlideVisual";

interface ProjectChapterSlideshowProps {
  project: ProjectItem;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export function ProjectChapterSlideshow({
  project,
  collapsible = true,
  defaultOpen = false,
}: ProjectChapterSlideshowProps) {
  const { theme } = project;
  const [isOpen, setIsOpen] = useState(!collapsible || defaultOpen);

  const slides: CarouselSlideItem[] = project.slides.map((slide) => ({
    id: slide.id,
    label: slide.label,
    content: (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p
            style={{ color: theme.accent }}
            className="font-mono text-xs uppercase tracking-[0.16em]"
          >
            {slide.label}
          </p>
          <h3
            style={{ color: theme.text }}
            className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug"
          >
            {slide.title}
          </h3>
          <p
            style={{ color: theme.muted }}
            className="text-sm sm:text-base leading-relaxed"
          >
            {slide.description}
          </p>
        </div>

        <div className="lg:col-span-8">
          <SlideVisual visual={slide.visual} theme={theme} />
        </div>
      </div>
    ),
  }));

  return (
    <div className="space-y-3">
      {collapsible && (
        <div
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
          className="rounded-sm border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p
              style={{ color: theme.accent }}
              className="font-mono text-[11px] uppercase tracking-[0.18em]"
            >
              Project Walkthrough · {slides.length} Slides
            </p>
            <p style={{ color: theme.text }} className="text-base sm:text-lg font-medium">
              {slides.map((s) => s.label.replace(/^\d+\s*\/\s*/, "")).join(" · ")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            style={{
              borderColor: isOpen ? theme.accent : theme.border,
              backgroundColor: isOpen ? theme.tagBg : "transparent",
              color: isOpen ? theme.accent : theme.text,
            }}
            className="min-h-10 inline-flex items-center gap-2 rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer hover:opacity-85"
          >
            <span>{isOpen ? "Hide Slides" : `Open ${slides.length} Slides`}</span>
            <span aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
          </button>
        </div>
      )}

      {isOpen && (
        <Slideshow
          ariaLabel={`${project.shortTitle} project slides`}
          slides={slides}
          accentColor={theme.accent}
          borderColor={theme.border}
          textColor={theme.text}
          mutedColor={theme.muted}
          surfaceBg={theme.surface}
        />
      )}
    </div>
  );
}
