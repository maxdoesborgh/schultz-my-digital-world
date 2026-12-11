"use client";

import React, { useEffect, useRef, useState } from "react";

export interface VfTextSegment {
  text: string;
  highlight?: boolean;
}

interface VfRevealTextProps {
  segments: VfTextSegment[];
  surface?: "light" | "dark" | "color";
  className?: string;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function lerpRgb(
  from: [number, number, number],
  to: [number, number, number],
  t: number
): string {
  return `rgb(${lerpChannel(from[0], to[0], t)}, ${lerpChannel(
    from[1],
    to[1],
    t
  )}, ${lerpChannel(from[2], to[2], t)})`;
}

/**
 * Forward right-leaning (/) variable-slant scroll animation matching schultzschultz.com:
 * - Never leans backwards to the left (negative skewX = forward italic slant to the right /)
 * - On light sections: #888888 -> #000000 on highlights
 * - On dark sections:  #888888 -> #FFFFFF on highlights
 * - On color sections (#A5F4FF / #7EEBAA): #000000 -> #FFFFFF on highlights (matching "reach out!" in screenshot)
 */
export function VfRevealText({
  segments,
  surface = "light",
  className = "",
}: VfRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let rafId: number | null = null;
    let timeoutId: number | null = null;
    let triggered = false;

    const startAnimation = () => {
      const duration = 1400;
      const startTime = performance.now();

      const step = (now: number) => {
        const raw = Math.min((now - startTime) / duration, 1);
        setProgress(easeInOutCubic(raw));
        if (raw < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            timeoutId = window.setTimeout(startAnimation, 300);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const grey: [number, number, number] = [136, 136, 136];
  const black: [number, number, number] = [0, 0, 0];
  const white: [number, number, number] = [255, 255, 255];

  const baseColor =
    surface === "color" ? "rgb(0, 0, 0)" : "rgb(136, 136, 136)";

  const highlightColor =
    surface === "light"
      ? lerpRgb(grey, black, progress)
      : surface === "dark"
        ? lerpRgb(grey, white, progress)
        : lerpRgb(black, white, progress);

  // Both slants tilt forward to the RIGHT (negative skewX in CSS = forward '/' oblique!)
  // Base text slants smoothly to -9deg (/); highlighted words slant smoothly to -11deg (/)
  const baseSkew = (-9 * progress).toFixed(2);
  const highlightSkew = (-11 * progress).toFixed(2);

  return (
    <p
      ref={containerRef}
      className={`text-[clamp(1.85rem,3.8vw,3.15rem)] leading-[1.22] tracking-[-0.015em] font-normal ${className}`}
    >
      {segments.map((seg, sIdx) => {
        const tokens = seg.text.split(/(\s+)/);
        return (
          <React.Fragment key={sIdx}>
            {tokens.map((tok, tIdx) => {
              if (/^\s+$/.test(tok) || tok === "") {
                return <React.Fragment key={tIdx}> </React.Fragment>;
              }
              return (
                <span
                  key={tIdx}
                  style={{
                    color: seg.highlight ? highlightColor : baseColor,
                    transform: `skewX(${
                      seg.highlight ? highlightSkew : baseSkew
                    }deg)`,
                    fontWeight: seg.highlight ? 500 : 400,
                  }}
                  className="inline-block will-change-transform"
                >
                  {tok}
                </span>
              );
            })}
          </React.Fragment>
        );
      })}
    </p>
  );
}
