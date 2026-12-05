"use client";

import React from "react";
import Image from "next/image";
import { PHOTOS } from "@/data/portfolio";
import { usePhotoLightbox } from "./PhotoLightboxContext";
import { RevealBlock } from "./RevealBlock";

interface EditorialPhotoProps {
  photoIndex: number;
  className?: string;
  captionColor?: string;
  borderColor?: string;
  uniformAspect?: boolean;
  priority?: boolean;
}

export function EditorialPhoto({
  photoIndex,
  className = "",
  captionColor = "currentColor",
  borderColor = "rgba(0,0,0,0.14)",
  uniformAspect = false,
  priority = false,
}: EditorialPhotoProps) {
  const { openPhotoAt } = usePhotoLightbox();
  const photo = PHOTOS[photoIndex] ?? PHOTOS[0];

  return (
    <figure className={`group ${className}`}>
      <RevealBlock variant="photo">
        <button
          type="button"
          onClick={() => openPhotoAt(photoIndex)}
          aria-label={`Open photograph ${photoIndex + 1} in full viewer`}
          style={{ borderColor }}
          className={`block w-full overflow-hidden rounded-[3px] border text-left transition-transform duration-300 ease-out hover:-translate-y-0.5 cursor-pointer ${
            uniformAspect ? "aspect-[3/4]" : ""
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            priority={priority}
            sizes="(max-width: 768px) 85vw, 360px"
            className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${
              uniformAspect ? "h-full" : "h-auto"
            }`}
          />
        </button>
      </RevealBlock>
      <div
        style={{ color: captionColor }}
        className="mt-2 flex justify-end font-mono text-[11px] uppercase tracking-[0.14em] opacity-0 group-hover:opacity-75 transition-opacity"
      >
        <span>Expand ↗</span>
      </div>
    </figure>
  );
}
