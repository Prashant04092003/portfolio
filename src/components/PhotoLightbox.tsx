"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import type { PhotoItem } from "@/data/portfolio";

interface PhotoLightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onSelectIndex,
  onClose,
}: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const current = activeIndex !== null ? photos[activeIndex] : null;
  const total = photos.length;

  const goPrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      onKeyDown={handleKeyDown}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(94vw,980px)] max-h-[92dvh] rounded-md border border-white/15 bg-[#161513] p-4 sm:p-6 text-[#F4F1EA] shadow-2xl"
    >
      {current && activeIndex !== null && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
            <div>
              <h1
                id="lightbox-title"
                className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-[#F4F1EA]"
              >
                Photo {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="min-h-10 min-w-10 inline-flex items-center justify-center rounded border border-white/20 px-3 font-mono text-xs uppercase tracking-wider hover:border-white/50 transition-colors cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="min-h-10 min-w-10 inline-flex items-center justify-center rounded border border-white/20 px-3 font-mono text-xs uppercase tracking-wider hover:border-white/50 transition-colors cursor-pointer"
              >
                Next →
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close photograph viewer"
                autoFocus
                className="min-h-10 min-w-10 inline-flex items-center justify-center rounded border border-[#FF3B1F]/70 bg-[#FF3B1F]/15 px-3 font-mono text-xs uppercase tracking-wider text-[#FF6B54] hover:bg-[#FF3B1F] hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center bg-[#0E0D0C] rounded overflow-hidden max-h-[60dvh] p-2">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="max-h-[56dvh] w-auto h-auto object-contain rounded-sm"
              priority
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {photos.map((photo, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative shrink-0 overflow-hidden rounded-sm border transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#FF3B1F] ring-2 ring-[#FF3B1F]/60 scale-105"
                      : "border-white/15 opacity-55 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </dialog>
  );
}
