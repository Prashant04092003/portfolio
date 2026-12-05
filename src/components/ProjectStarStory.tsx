"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectStarStoryProps {
  project: ProjectItem;
  showInlineToggle?: boolean;
}

export function ProjectStarStory({
  project,
  showInlineToggle = false,
}: ProjectStarStoryProps) {
  const { theme, story } = project;

  return (
    <div className="space-y-4 max-w-2xl">
      <p
        style={{ color: theme.muted }}
        className="text-base sm:text-xl leading-relaxed"
      >
        {story}
      </p>
      {showInlineToggle && project.star && (
        <ProjectBreakdownInline project={project} />
      )}
    </div>
  );
}

function renderBulletList(
  value: string | string[],
  accentColor: string,
  textColor: string
) {
  const items = Array.isArray(value) ? value : [value];
  return (
    <dd className="space-y-2.5">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: accentColor }}
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
          />
          <span
            style={{ color: textColor }}
            className="text-[15px] sm:text-base leading-[1.68]"
          >
            {item}
          </span>
        </div>
      ))}
    </dd>
  );
}

function ProjectBreakdownInline({ project }: { project: ProjectItem }) {
  const { theme, star } = project;
  const [isOpen, setIsOpen] = useState(false);

  if (!star) return null;

  const sections = [
    { label: "The Problem", text: star.situation },
    { label: "Objective", text: star.task },
    { label: "Approach", text: star.action },
    { label: "Measured Impact", text: star.result },
  ];

  return (
    <div className="space-y-4">
      <div>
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
          <span>{isOpen ? "Hide Breakdown" : "Problem & Impact Breakdown"}</span>
          <span aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
        </button>
      </div>

      {isOpen && (
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          {sections.map((section) => (
            <div
              key={section.label}
              style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
              className="rounded-sm border p-6 sm:p-7 space-y-3"
            >
              <dt
                style={{ color: theme.accent }}
                className="font-mono text-xs uppercase tracking-[0.16em] font-semibold"
              >
                {section.label}
              </dt>
              {renderBulletList(section.text, theme.accent, theme.text)}
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function ProjectBreakdownSection({
  project,
  defaultOpen = false,
}: {
  project: ProjectItem;
  defaultOpen?: boolean;
}) {
  const { theme, star } = project;
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (!star) return null;

  const sections = [
    { label: "The Problem", text: star.situation },
    { label: "Objective", text: star.task },
    { label: "Approach", text: star.action },
    { label: "Measured Impact", text: star.result },
  ];

  return (
    <section
      aria-label="Problem and Impact Breakdown"
      style={{ borderColor: theme.border, backgroundColor: theme.surface }}
      className="rounded-sm border p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p
            style={{ color: theme.accent }}
            className="font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            Case Overview
          </p>
          <p style={{ color: theme.text }} className="text-base sm:text-lg font-medium">
            Problem · Objective · Approach · Impact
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
          <span>{isOpen ? "Hide Breakdown" : "Problem & Impact Breakdown"}</span>
          <span aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
        </button>
      </div>

      {isOpen && (
        <dl
          className="mt-6 pt-6 border-t grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
          style={{ borderColor: theme.border }}
        >
          {sections.map((section) => (
            <div
              key={section.label}
              style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
              className="rounded-sm border p-6 sm:p-7 space-y-3"
            >
              <dt
                style={{ color: theme.accent }}
                className="font-mono text-xs uppercase tracking-[0.16em] font-semibold"
              >
                {section.label}
              </dt>
              {renderBulletList(section.text, theme.accent, theme.text)}
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
