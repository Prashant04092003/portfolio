"use client";

import React, { useState } from "react";
import { EXPERIENCE_SLIDES } from "@/data/portfolio";

type ExperienceBucket = "internships" | "education";

export function ExperienceSlideshow() {
  const [openBucket, setOpenBucket] = useState<ExperienceBucket | null>("internships");

  const internships = EXPERIENCE_SLIDES.filter((exp) => !exp.timeline);
  const education = EXPERIENCE_SLIDES.find((exp) => exp.timeline);

  return (
    <div className="space-y-3">
      {/* Internships Box */}
      <div className="rounded-sm border border-[#141413]/20 bg-[#FFFFFF]/80 transition-colors">
        <button
          type="button"
          onClick={() => setOpenBucket(openBucket === "internships" ? null : "internships")}
          aria-expanded={openBucket === "internships"}
          aria-controls="exp-group-internships"
          className="w-full px-5 py-5 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer hover:bg-black/[0.03] transition-colors"
        >
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141413]">
              Internships
            </h3>
            <p className="text-sm text-[#4F4B43] max-w-2xl">
              Payment risk analytics, social media BI, and applied AI workflow engineering.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#4F4B43] tabular-nums">
              {String(internships.length).padStart(2, "0")} Roles
            </span>
            <span
              aria-hidden="true"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#141413]/25 font-mono text-sm transition-transform duration-200 ${
                openBucket === "internships" ? "rotate-90 bg-[#141413] text-[#F4F1EA]" : "text-[#141413]"
              }`}
            >
              →
            </span>
          </div>
        </button>

        {openBucket === "internships" && (
          <div
            id="exp-group-internships"
            className="border-t border-[#141413]/15 px-5 py-4 sm:px-6 sm:py-5 bg-white/75"
          >
            <ul className="divide-y divide-[#141413]/12">
              {internships.map((exp) => (
                <li
                  key={exp.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="text-base sm:text-lg font-semibold text-[#141413]">
                        {exp.org}
                      </span>
                      <span className="text-sm font-medium text-[#D9381E]">
                        · {exp.role}
                      </span>
                      <span className="font-mono text-[11px] text-[#5C574E]">
                        · {exp.period} · {exp.location}
                      </span>
                    </div>
                    <p className="text-sm text-[#4A463E] leading-relaxed">
                      {exp.summary}
                    </p>
                  </div>

                  {exp.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {exp.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xs border border-[#141413]/20 px-2.5 py-0.5 font-mono text-[11px] text-[#3A3730]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Education Box */}
      {education?.timeline && (
        <div className="rounded-sm border border-[#141413]/20 bg-[#FFFFFF]/80 transition-colors">
          <button
            type="button"
            onClick={() => setOpenBucket(openBucket === "education" ? null : "education")}
            aria-expanded={openBucket === "education"}
            aria-controls="exp-group-education"
            className="w-full px-5 py-5 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer hover:bg-black/[0.03] transition-colors"
          >
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141413]">
                Education
              </h3>
              <p className="text-sm text-[#4F4B43] max-w-2xl">
                Statistics, mathematics, and data science foundations.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#4F4B43] tabular-nums">
                {education.period}
              </span>
              <span
                aria-hidden="true"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#141413]/25 font-mono text-sm transition-transform duration-200 ${
                  openBucket === "education" ? "rotate-90 bg-[#141413] text-[#F4F1EA]" : "text-[#141413]"
                }`}
              >
                →
              </span>
            </div>
          </button>

          {openBucket === "education" && (
            <div
              id="exp-group-education"
              className="border-t border-[#141413]/15 px-5 py-4 sm:px-6 sm:py-5 bg-white/75"
            >
              <ul className="divide-y divide-[#141413]/12">
                {education.timeline.map((row) => (
                  <li
                    key={row.institution}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <span className="sm:col-span-3 font-mono text-xs uppercase tracking-[0.12em] text-[#545047] tabular-nums">
                      {row.period}
                    </span>
                    <span className="sm:col-span-4 text-base sm:text-lg font-semibold text-[#141413]">
                      {row.institution}
                    </span>
                    <span className="sm:col-span-5 text-sm sm:text-base text-[#3D3A33]">
                      {row.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
