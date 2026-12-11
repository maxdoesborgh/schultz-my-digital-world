"use client";

import React, { useEffect, useState } from "react";
import { withBasePath } from "@/lib/basePath";

export function HeroSection() {
  const [arrowOpacity, setArrowOpacity] = useState(1);

  // Port of schultzschultz.com Hero arrow motion_fx_opacity_effect (fades smoothly between 15% and 55% scroll)
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const y = window.scrollY;
      const start = vh * 0.15;
      const end = vh * 0.55;
      if (y <= start) {
        setArrowOpacity(1);
      } else if (y >= end) {
        setArrowOpacity(0);
      } else {
        setArrowOpacity(1 - (y - start) / (end - start));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="start"
      data-surface="dark"
      aria-label="My Digital World — Showreel Hero"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-black pb-10 text-white lg:min-h-[900px]"
    >
      {/* Real Fullscreen Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={withBasePath("/videos/hero.mp4")} type="video/mp4" />
        <source
          src="https://assets.mixkit.co/videos/31751/31751-720.mp4"
          type="video/mp4"
        />
      </video>

      <h1 className="sr-only">
        My Digital World — Digital Design, Visual Identity, Motion &amp;
        Creative Technology Studio by Max Doesborgh
      </h1>

      {/* Clean Bottom Scroll Down Arrow with scroll-linked fade */}
      <div
        style={{ opacity: arrowOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-center px-6 transition-opacity duration-100 md:px-12"
      >
        <a
          href="#get-in-touch"
          aria-label="Scroll down to introduction"
          className="inline-flex h-14 w-14 items-center justify-center text-white mix-blend-difference transition-transform duration-200 hover:translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 400 400"
            aria-hidden="true"
            className="h-12 w-12 fill-current"
          >
            <polygon points="294.34 191.51 210 275.86 210 98 190 98 190 275.86 105.66 191.51 91.51 205.66 200 314.14 308.49 205.66 294.34 191.51" />
          </svg>
        </a>
      </div>
    </section>
  );
}
