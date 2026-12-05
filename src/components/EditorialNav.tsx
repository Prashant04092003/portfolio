"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export interface ChapterAnchor {
  id: string;
  num: string;
  label: string;
  isDark?: boolean;
}

interface EditorialNavProps {
  chapters: ChapterAnchor[];
}

export function EditorialNav({ chapters }: EditorialNavProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "cover");

  useEffect(() => {
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { threshold: 0.4 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const activeChapter = chapters.find((c) => c.id === activeId);
  const onDark = Boolean(activeChapter?.isDark);
  const showMonogram = activeId !== "cover";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 sm:px-9 sm:py-5">
        <Link
          href="#cover"
          aria-label="Prashant Srivastava — Back to top"
          className={`pointer-events-auto font-bold tracking-tighter text-2xl leading-none transition-all duration-300 ${
            showMonogram ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
          } ${onDark ? "text-[#FF3B1F]" : "text-[#FF1E00]"}`}
        >
          ps
        </Link>

        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-sm border px-2 py-1 backdrop-blur-md transition-colors duration-300 ${
            onDark
              ? "border-white/20 bg-[#141413]/75 text-[#F4F1EA]"
              : "border-[#141413]/15 bg-[#F4F1EA]/80 text-[#141413]"
          }`}
        >
          <a
            href="#intro"
            className="min-h-8 inline-flex items-center px-2 font-mono text-[11px] uppercase tracking-[0.14em] hover:opacity-70"
          >
            About
          </a>
          <a
            href="#experience"
            className="min-h-8 inline-flex items-center px-2 font-mono text-[11px] uppercase tracking-[0.14em] hover:opacity-70"
          >
            Exp
          </a>
          <a
            href="#projects"
            className="min-h-8 inline-flex items-center px-2 font-mono text-[11px] uppercase tracking-[0.14em] hover:opacity-70"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="min-h-8 inline-flex items-center px-2 font-mono text-[11px] uppercase tracking-[0.14em] bg-[#141413] text-[#F4F1EA] rounded-xs hover:bg-[#FF1E00] transition-colors"
          >
            Contact
          </a>
        </nav>
      </header>

      <nav
        aria-label="Page chapters"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2"
      >
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={isActive ? "location" : undefined}
              aria-label={`Jump to ${chapter.num} ${chapter.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-wider transition-opacity ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                } ${onDark ? "text-[#F4F1EA]" : "text-[#141413]"}`}
              >
                {chapter.label}
              </span>
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-[#FF1E00]"
                    : onDark
                    ? "w-2 bg-white/35 group-hover:bg-white/75"
                    : "w-2 bg-black/25 group-hover:bg-black/65"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
