"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PROJECT_CATEGORIES,
  getProjectsByCategory,
  type CategoryId,
} from "@/data/portfolio";

export function ProjectBucketsHub() {
  const [openCategory, setOpenCategory] = useState<CategoryId | null>("applied-ml");

  return (
    <div className="space-y-3">
      {PROJECT_CATEGORIES.map((category) => {
        const items = getProjectsByCategory(category.id);
        const isOpen = openCategory === category.id;
        const panelId = `project-group-${category.id}`;

        return (
          <div
            key={category.id}
            className="rounded-sm border border-[#141413]/20 bg-[#F4F1EA]/70 transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenCategory(isOpen ? null : category.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-5 py-5 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer hover:bg-black/[0.03] transition-colors"
            >
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141413]">
                  {category.title}
                </h3>
                <p className="text-sm text-[#4F4B43] max-w-2xl">{category.subtitle}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#4F4B43] tabular-nums">
                  {String(items.length).padStart(2, "0")} Projects
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#141413]/25 font-mono text-sm transition-transform duration-200 ${
                    isOpen ? "rotate-90 bg-[#141413] text-[#F4F1EA]" : "text-[#141413]"
                  }`}
                >
                  →
                </span>
              </div>
            </button>

            {isOpen && (
              <div
                id={panelId}
                className="border-t border-[#141413]/15 px-5 py-4 sm:px-6 sm:py-5 bg-white/60"
              >
                <ul className="divide-y divide-[#141413]/12">
                  {items.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="group py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:pl-1.5 transition-all"
                      >
                        <div className="space-y-1 max-w-2xl">
                          <div className="flex flex-wrap items-baseline gap-2.5">
                            <span className="text-base sm:text-lg font-semibold text-[#141413] group-hover:text-[#D9381E] transition-colors">
                              {project.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#5C574E]">
                              · {project.period}
                            </span>
                          </div>
                          <p className="text-sm text-[#4A463E] leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-xs border border-[#141413]/20 px-2 py-0.5 font-mono text-[11px] text-[#3A3730]"
                            >
                              {tag}
                            </span>
                          ))}
                          <span className="ml-1 font-mono text-xs uppercase tracking-wider text-[#141413] group-hover:text-[#D9381E] group-hover:translate-x-0.5 transition-all">
                            View Project →
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
