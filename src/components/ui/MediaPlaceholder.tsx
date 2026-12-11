"use client";

import React, { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/basePath";
import { KineticCanvas } from "./KineticCanvas";
import type { MotionPreset } from "./ShowreelContext";
import { ScrollReveal } from "./ScrollReveal";

interface MediaPlaceholderProps {
  label: string;
  subtitle?: string;
  year?: string;
  preset?: MotionPreset;
  videoSrc?: string;
  videoFallbackSrc?: string;
  surface?: "light" | "dark" | "cyan";
  aspectClass?: string;
  delayMs?: number;
  className?: string;
}

export function MediaPlaceholder({
  label,
  preset = "visual-system",
  videoSrc,
  videoFallbackSrc,
  surface = "light",
  aspectClass = "aspect-video",
  delayMs = 0,
  className = "",
}: MediaPlaceholderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Exact port of schultzschultz.com IntersectionObserver video play/pause (rootMargin: '200px 0px')
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (v.paused) {
              v.play().catch(() => {});
            }
          } else if (!v.paused) {
            v.pause();
          }
        });
      },
      { rootMargin: "200px 0px" }
    );

    io.observe(v);
    return () => io.disconnect();
  }, [videoSrc]);

  const borderStyles =
    surface === "dark"
      ? "border-white/15 bg-[#0D0D10]"
      : surface === "cyan"
        ? "border-black/20 bg-[#0D0D10]"
        : "border-black/15 bg-[#0D0D10]";

  return (
    <ScrollReveal delayMs={delayMs}>
      <div
        className={`group relative w-full overflow-hidden border ${aspectClass} ${borderStyles} ${className}`}
      >
        {videoSrc ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="block h-full w-full object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          >
            <source src={withBasePath(videoSrc)} type="video/mp4" />
            {videoFallbackSrc && (
              <source src={videoFallbackSrc} type="video/mp4" />
            )}
          </video>
        ) : (
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <KineticCanvas preset={preset} />
          </div>
        )}
        <span className="sr-only">{label}</span>
      </div>
    </ScrollReveal>
  );
}
