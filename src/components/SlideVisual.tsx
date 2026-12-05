"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ProjectTheme, SlideVisual as SlideVisualType } from "@/data/portfolio";

interface SlideVisualProps {
  visual: SlideVisualType;
  theme: ProjectTheme;
}

export function SlideVisual({ visual, theme }: SlideVisualProps) {
  const [selectedNode, setSelectedNode] = useState(0);
  const [selectedThreshold, setSelectedThreshold] = useState(1);
  const [compareMode, setCompareMode] = useState<"left" | "right">("right");
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

  if (visual.type === "gallery") {
    const activeView = visual.views[selectedGalleryIdx] ?? visual.views[0];
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {visual.views.map((view, idx) => {
            const isSelected = idx === selectedGalleryIdx;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setSelectedGalleryIdx(idx)}
                aria-pressed={isSelected}
                style={{
                  borderColor: isSelected ? theme.accent : theme.border,
                  backgroundColor: isSelected ? theme.tagBg : "transparent",
                  color: isSelected ? theme.accent : theme.muted,
                }}
                className={`min-h-8 rounded-xs border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  isSelected ? "font-semibold" : "hover:opacity-100 opacity-80"
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>

        {activeView && (
          <figure className="space-y-2 max-w-[740px]">
            <div
              style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
              className="overflow-hidden rounded-sm border"
            >
              <Image
                src={activeView.src}
                alt={activeView.alt}
                width={activeView.width}
                height={activeView.height}
                unoptimized
                sizes="(max-width: 1024px) 95vw, 860px"
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption
              style={{ color: theme.muted }}
              className="font-mono text-[11px] tracking-[0.04em]"
            >
              {activeView.caption}
            </figcaption>
          </figure>
        )}
      </div>
    );
  }

  if (visual.type === "screenshot") {
    return (
      <figure className="space-y-2 max-w-[740px]">
        <div
          style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
          className="overflow-hidden rounded-sm border"
        >
          <Image
            src={visual.src}
            alt={visual.alt}
            width={visual.width}
            height={visual.height}
            unoptimized
            sizes="(max-width: 1024px) 95vw, 860px"
            className="w-full h-auto object-cover"
          />
        </div>
        <figcaption
          style={{ color: theme.muted }}
          className="font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {visual.caption}
        </figcaption>
      </figure>
    );
  }

  if (visual.type === "metrics") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {visual.items.map((item) => (
          <div
            key={item.label}
            style={{
              borderColor: theme.border,
              backgroundColor: theme.tagBg,
            }}
            className="rounded-sm border p-3.5 sm:p-4 flex flex-col justify-between gap-2"
          >
            <span
              style={{ color: theme.muted }}
              className="font-mono text-[11px] uppercase tracking-[0.12em]"
            >
              {item.label}
            </span>
            <div>
              <p
                style={{ color: theme.text }}
                className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums"
              >
                {item.value}
              </p>
              {item.note && (
                <p style={{ color: theme.muted }} className="mt-1 font-mono text-[11px]">
                  {item.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (visual.type === "bars") {
    return (
      <div className="space-y-4">
        <p
          style={{ color: theme.muted }}
          className="font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {visual.caption}
        </p>
        <div className="space-y-3.5">
          {visual.items.map((bar) => (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span style={{ color: theme.text }} className="text-sm font-medium">
                  {bar.label}
                </span>
                <span
                  style={{ color: bar.accent ? theme.accent : theme.muted }}
                  className="font-mono text-xs font-medium tabular-nums"
                >
                  {bar.valueLabel}
                </span>
              </div>
              <div
                style={{ backgroundColor: theme.tagBg, borderColor: theme.border }}
                className="h-2.5 w-full overflow-hidden rounded-xs border"
              >
                <div
                  style={{
                    width: `${bar.percent}%`,
                    backgroundColor: bar.accent ? theme.accent : theme.text,
                    opacity: bar.accent ? 1 : 0.45,
                  }}
                  className="h-full transition-all duration-500 ease-out"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === "pipeline") {
    const active = visual.nodes[selectedNode] ?? visual.nodes[0];
    return (
      <div className="space-y-3.5">
        <p
          style={{ color: theme.muted }}
          className="font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {visual.caption}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {visual.nodes.map((node, idx) => {
            const isSelected = idx === selectedNode;
            return (
              <button
                key={node.step}
                type="button"
                onClick={() => setSelectedNode(idx)}
                aria-pressed={isSelected}
                style={{
                  borderColor: isSelected ? theme.accent : theme.border,
                  backgroundColor: isSelected ? theme.tagBg : "transparent",
                }}
                className="rounded-sm border p-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: theme.text }} className="text-sm font-medium">
                    {node.step}
                  </span>
                  <span
                    style={{
                      color: isSelected ? theme.accent : theme.muted,
                    }}
                    className="font-mono text-[10px] uppercase tracking-wider"
                  >
                    {node.owner}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {active && (
          <div
            style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
            className="rounded-sm border p-3.5"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                style={{ color: theme.accent }}
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                {active.owner}
              </span>
              <span style={{ color: theme.muted }} className="font-mono text-[11px]">
                {active.step}
              </span>
            </div>
            <p style={{ color: theme.text }} className="text-sm leading-relaxed">
              {active.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (visual.type === "threshold") {
    const active = visual.points[selectedThreshold] ?? visual.points[0];
    return (
      <div className="space-y-4">
        <p
          style={{ color: theme.muted }}
          className="font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {visual.caption}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {visual.points.map((pt, idx) => {
            const isSelected = idx === selectedThreshold;
            return (
              <button
                key={pt.threshold}
                type="button"
                onClick={() => setSelectedThreshold(idx)}
                aria-pressed={isSelected}
                style={{
                  borderColor: isSelected ? theme.accent : theme.border,
                  backgroundColor: isSelected ? theme.tagBg : "transparent",
                  color: theme.text,
                }}
                className="min-h-11 rounded-sm border px-2.5 py-2 text-left transition-colors cursor-pointer"
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-75">
                  {pt.threshold}
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-medium">
                  {pt.label}
                </span>
              </button>
            );
          })}
        </div>
        {active && (
          <div
            style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
            className="grid grid-cols-3 gap-3 rounded-sm border p-3.5"
          >
            <div>
              <span style={{ color: theme.muted }} className="font-mono text-[10px] uppercase">
                Recall
              </span>
              <p
                style={{ color: theme.accent }}
                className="text-xl sm:text-2xl font-semibold tabular-nums mt-0.5"
              >
                {active.recall}
              </p>
            </div>
            <div>
              <span style={{ color: theme.muted }} className="font-mono text-[10px] uppercase">
                Tradeoff
              </span>
              <p style={{ color: theme.text }} className="text-xs sm:text-sm font-medium mt-1">
                {active.precision}
              </p>
            </div>
            <div>
              <span style={{ color: theme.muted }} className="font-mono text-[10px] uppercase">
                Action
              </span>
              <p style={{ color: theme.text }} className="text-xs sm:text-sm mt-1">
                {active.action}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (visual.type === "analytics_slide") {
    const activeTab = visual.tabs[selectedGalleryIdx] ?? visual.tabs[0];

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {visual.tabs.map((tab, idx) => {
            const isSelected = idx === selectedGalleryIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedGalleryIdx(idx)}
                aria-pressed={isSelected}
                style={{
                  borderColor: isSelected ? theme.accent : theme.border,
                  backgroundColor: isSelected ? theme.tagBg : "transparent",
                  color: isSelected ? theme.accent : theme.muted,
                }}
                className={`min-h-8 rounded-xs border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  isSelected ? "font-semibold" : "hover:opacity-100 opacity-80"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab && activeTab.kind === "metrics" && (
          <div className="space-y-2.5">
            <div
              className={`grid ${
                activeTab.stats.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"
              } gap-2.5 sm:gap-3`}
            >
              {activeTab.stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    borderColor: stat.accent ? theme.accent : theme.border,
                    backgroundColor: theme.tagBg,
                  }}
                  className="rounded-sm border p-3.5 space-y-1"
                >
                  <span
                    style={{ color: theme.muted }}
                    className="block font-mono text-[10px] uppercase tracking-[0.12em]"
                  >
                    {stat.label}
                  </span>
                  <p
                    style={{ color: stat.accent ? theme.accent : theme.text }}
                    className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums"
                  >
                    {stat.value}
                  </p>
                  {stat.note && (
                    <p style={{ color: theme.muted }} className="font-mono text-[11px] leading-snug">
                      {stat.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {activeTab.note && (
              <p style={{ color: theme.muted }} className="font-mono text-[11px]">
                {activeTab.note}
              </p>
            )}
          </div>
        )}

        {activeTab && activeTab.kind === "bars" && (
          <div
            style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
            className="rounded-sm border p-3.5 sm:p-4 space-y-3"
          >
            <p
              style={{ color: theme.muted }}
              className="font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              {activeTab.caption}
            </p>
            <div className="space-y-2.5">
              {activeTab.rows.map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs sm:text-sm">
                    <span style={{ color: theme.text }} className="font-medium">
                      {row.name}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-2.5 font-mono text-xs tabular-nums">
                      <span style={{ color: row.accent ? theme.accent : theme.text }}>
                        {row.primary}
                      </span>
                      {row.secondary && (
                        <span style={{ color: theme.muted }}>{row.secondary}</span>
                      )}
                    </div>
                  </div>
                  {typeof row.percent === "number" && (
                    <div
                      style={{ borderColor: theme.border }}
                      className="h-2 w-full overflow-hidden rounded-xs border bg-black/10"
                    >
                      <div
                        style={{
                          width: `${row.percent}%`,
                          backgroundColor: row.accent ? theme.accent : theme.text,
                          opacity: row.accent ? 1 : 0.45,
                        }}
                        className="h-full"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            {activeTab.note && (
              <p style={{ color: theme.muted }} className="font-mono text-[11px] pt-1">
                {activeTab.note}
              </p>
            )}
          </div>
        )}

        {activeTab && activeTab.kind === "screenshot" && (
          <figure className="space-y-2 max-w-[740px]">
            <div
              style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
              className="overflow-hidden rounded-sm border"
            >
              <Image
                src={activeTab.src}
                alt={activeTab.alt}
                width={activeTab.width}
                height={activeTab.height}
                unoptimized
                sizes="(max-width: 1024px) 95vw, 860px"
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption
              style={{ color: theme.muted }}
              className="font-mono text-[11px] tracking-[0.04em]"
            >
              {activeTab.caption}
            </figcaption>
          </figure>
        )}
      </div>
    );
  }

  const activeSide = compareMode === "left";
  return (
    <div className="space-y-3.5">
      <div className="inline-flex rounded-sm border p-1" style={{ borderColor: theme.border }}>
        <button
          type="button"
          onClick={() => setCompareMode("left")}
          aria-pressed={activeSide}
          style={{
            backgroundColor: activeSide ? theme.text : "transparent",
            color: activeSide ? theme.bg : theme.text,
          }}
          className="min-h-9 rounded-xs px-3 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
        >
          {visual.leftTitle}
        </button>
        <button
          type="button"
          onClick={() => setCompareMode("right")}
          aria-pressed={!activeSide}
          style={{
            backgroundColor: !activeSide ? theme.accent : "transparent",
            color: !activeSide ? (theme.isDark ? "#141413" : "#FFFFFF") : theme.text,
          }}
          className="min-h-9 rounded-xs px-3 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
        >
          {visual.rightTitle}
        </button>
      </div>
      <div
        style={{ borderColor: theme.border, backgroundColor: theme.tagBg }}
        className="rounded-sm border p-4"
      >
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <p style={{ color: theme.text }} className="text-sm font-semibold">
            {activeSide ? visual.leftTitle : visual.rightTitle}
          </p>
          <span
            style={{ color: activeSide ? theme.muted : theme.accent }}
            className="font-mono text-[11px] uppercase tracking-wider"
          >
            {activeSide ? visual.leftSubtitle : visual.rightSubtitle}
          </span>
        </div>
        <ul className="space-y-2">
          {(activeSide ? visual.leftItems : visual.rightItems).map((line) => (
            <li
              key={line}
              style={{ color: theme.muted }}
              className="flex items-start gap-2 text-sm leading-relaxed"
            >
              <span style={{ color: theme.accent }} aria-hidden="true">
                —
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
