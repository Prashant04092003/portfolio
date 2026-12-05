"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { PHOTOS, type PhotoItem } from "@/data/portfolio";
import { PhotoLightbox } from "./PhotoLightbox";

interface LightboxContextValue {
  openPhotoAt: (index: number) => void;
  photos: PhotoItem[];
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function PhotoLightboxProvider({ children }: { children: React.ReactNode }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openPhotoAt = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(index, PHOTOS.length - 1));
    setActiveIndex(safeIndex);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <LightboxContext.Provider value={{ openPhotoAt, photos: PHOTOS }}>
      {children}
      <PhotoLightbox
        photos={PHOTOS}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onClose={close}
      />
    </LightboxContext.Provider>
  );
}

export function usePhotoLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error("usePhotoLightbox must be used inside PhotoLightboxProvider");
  }
  return ctx;
}
