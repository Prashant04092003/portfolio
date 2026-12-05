"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselSlideItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface SlideshowProps {
  ariaLabel: string;
  slides: CarouselSlideItem[];
  accentColor: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
  surfaceBg: string;
}

export function Slideshow({
  ariaLabel,
  slides,
  accentColor,
  borderColor,
  textColor,
  mutedColor,
  surfaceBg,
}: SlideshowProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const lastSettledRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const total = slides.length;

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    return bestIdx;
  }, []);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const wrapped = ((targetIdx % total) + total) % total;
      const child = track.children[wrapped] as HTMLElement | undefined;
      if (!child) return;

      pendingTargetRef.current = wrapped;
      setActiveIndex(wrapped);

      const delta =
        child.offsetLeft -
        track.scrollLeft -
        (track.clientWidth - child.offsetWidth) / 2;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || Math.abs(delta) < 2) {
        if (Math.abs(delta) >= 2) {
          track.scrollBy({ left: delta, behavior: "auto" });
        }
        pendingTargetRef.current = null;
        if (lastSettledRef.current !== wrapped) {
          lastSettledRef.current = wrapped;
          setAnnouncement(`Slide ${wrapped + 1} of ${total}`);
        }
        return;
      }

      track.scrollBy({
        left: delta,
        behavior: "smooth",
      });

      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => {
        pendingTargetRef.current = null;
      }, 650);
    },
    [total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleSettle = () => {
      const settled = getNearestSlideIndex();
      pendingTargetRef.current = null;
      setActiveIndex(settled);
      if (lastSettledRef.current !== settled) {
        lastSettledRef.current = settled;
        setAnnouncement(`Slide ${settled + 1} of ${total}`);
      }
    };

    const supportsScrollEnd = "onscrollend" in globalThis;

    const handleScroll = () => {
      if (pendingTargetRef.current === null) {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          const nearest = getNearestSlideIndex();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(handleSettle, 140);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, [getNearestSlideIndex, total]);

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "BUTTON" || tag === "A" || tag === "INPUT") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className="space-y-4"
    >
      {/* Controls before track in DOM order per carousel guidance */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSlide((pendingTargetRef.current ?? activeIndex) - 1)}
            aria-label="Previous slide"
            style={{ borderColor, color: textColor }}
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-sm border px-3 font-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-75 cursor-pointer touch-manipulation"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide((pendingTargetRef.current ?? activeIndex) + 1)}
            aria-label="Next slide"
            style={{ borderColor, color: textColor }}
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-sm border px-3 font-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-75 cursor-pointer touch-manipulation"
          >
            Next →
          </button>
        </div>

        <p
          style={{ color: mutedColor }}
          className="font-mono text-xs uppercase tracking-[0.16em] tabular-nums"
        >
          {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>

      {/* Horizontally scrollable snap track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Slides"
        onKeyDown={handleTrackKeyDown}
        className="carousel-track rounded-sm focus-visible:outline-offset-4"
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}`}
            style={{
              backgroundColor: surfaceBg,
              borderColor,
            }}
            className="rounded-sm border p-5 sm:p-7 transition-transform duration-300"
          >
            {slide.content}
          </div>
        ))}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Clean numbered slide controls (1, 2, 3...) */}
      <nav aria-label="Choose a slide" className="flex flex-wrap items-center gap-2">
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
              aria-current={isCurrent ? "true" : undefined}
              style={{
                borderColor: isCurrent ? accentColor : borderColor,
                color: isCurrent ? textColor : mutedColor,
                backgroundColor: isCurrent ? surfaceBg : "transparent",
              }}
              className={`min-h-9 min-w-9 inline-flex items-center justify-center rounded-sm border px-3 py-1 font-mono text-xs tabular-nums transition-all cursor-pointer touch-manipulation ${
                isCurrent ? "font-semibold ring-1" : "opacity-70 hover:opacity-100"
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </nav>
    </section>
  );
}
