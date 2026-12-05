"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  variant?: "editorial" | "photo";
}

export function RevealBlock({
  children,
  className = "",
  variant = "editorial",
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animClass = variant === "photo" ? "photo-curtain" : "editorial-reveal";

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`${animClass} ${className}`}
    >
      {children}
    </div>
  );
}
