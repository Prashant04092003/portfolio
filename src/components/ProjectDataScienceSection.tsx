"use client";

import React, { useEffect, useState } from "react";
import type { DataScienceReport, ProjectTheme } from "@/data/portfolio";

interface ProjectDataScienceSectionProps {
  report: DataScienceReport;
  theme: ProjectTheme;
  sectionId?: string;
}

export function ProjectDataScienceSection({
  report,
  theme,
  sectionId = "results",
}: ProjectDataScienceSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTableIdx, setActiveTableIdx] = useState(0);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === `#${sectionId}`) {
        setIsOpen(true);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [sectionId]);

  const activeTable = report.tables[activeTableIdx] ?? report.tables[0];

  return (
    <section
      id={sectionId}
      aria-label="Detailed Analytics and Model Stats"
      style={{ borderColor: theme.border, backgroundColor: theme.surface }}
      className="rounded-sm border p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p
            style={{ color: theme.accent }}
            className="font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            Analytics &amp; Model Breakdown
          </p>
          <h2
            style={{ color: theme.text }}
            className="text-lg sm:text-xl font-semibold tracking-tight"
          >
            {report.headline}
          </h2>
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
          <span>{isOpen ? "Hide Details" : "Open Analytics & Stats"}</span>
          <span aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="mt-6 pt-6 border-t space-y-8" style={{ borderColor: theme.border }}>

      {/* Dataset & Key Figures */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {report.datasetFacts.map((fact) => (
          <div
            key={fact.label}
            style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
            className="rounded-sm border p-4 space-y-1"
          >
            <span
              style={{ color: theme.muted }}
              className="block font-mono text-[11px] uppercase tracking-[0.12em]"
            >
              {fact.label}
            </span>
            <p
              style={{ color: theme.text }}
              className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums"
            >
              {fact.value}
            </p>
            {fact.note && (
              <p style={{ color: theme.muted }} className="font-mono text-[11px]">
                {fact.note}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Key Analytical Findings */}
      <div className="space-y-3">
        <h3
          style={{ color: theme.muted }}
          className="font-mono text-xs uppercase tracking-[0.16em]"
        >
          Key Statistical Findings
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {report.findings.map((finding) => (
            <li
              key={finding}
              style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
              className="rounded-sm border p-4 flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed"
            >
              <span style={{ color: theme.accent }} className="font-mono mt-0.5" aria-hidden="true">
                —
              </span>
              <span style={{ color: theme.text }}>{finding}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Model & Statistics Tables */}
      {report.tables.length > 0 && activeTable && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {report.tables.map((table, idx) => {
              const isSelected = idx === activeTableIdx;
              return (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => setActiveTableIdx(idx)}
                  aria-pressed={isSelected}
                  style={{
                    borderColor: isSelected ? theme.accent : theme.border,
                    backgroundColor: isSelected ? theme.tagBg : "transparent",
                    color: isSelected ? theme.accent : theme.muted,
                  }}
                  className={`min-h-9 rounded-xs border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    isSelected ? "font-semibold" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {table.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
            className="rounded-sm border p-4 sm:p-5 space-y-4"
          >
            <div className="space-y-1">
              <h3 style={{ color: theme.text }} className="text-lg font-semibold">
                {activeTable.title}
              </h3>
              <p style={{ color: theme.muted }} className="text-sm leading-relaxed">
                {activeTable.takeaway}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <caption className="visually-hidden">{activeTable.title}</caption>
                <thead>
                  <tr style={{ borderColor: theme.border }} className="border-b">
                    {activeTable.columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        style={{ color: theme.muted }}
                        className="py-2.5 pr-4 font-mono text-[11px] uppercase tracking-[0.12em] font-medium whitespace-nowrap"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: theme.border }}>
                  {activeTable.rows.map((row, rIdx) => (
                    <tr
                      key={row[0] ?? rIdx}
                      style={{ borderColor: theme.border }}
                      className="border-b last:border-b-0"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${rIdx}-${cIdx}`}
                          style={{ color: cIdx === 0 ? theme.text : theme.muted }}
                          className={`py-2.5 pr-4 whitespace-nowrap ${
                            cIdx === 0 ? "font-medium" : "font-mono text-xs tabular-nums"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
        </div>
      )}
    </section>
  );
}
