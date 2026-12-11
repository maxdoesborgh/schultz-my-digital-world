"use client";

import React, { useEffect, useRef } from "react";

const WORDS = ["MY", "DIGITAL", "WORLD"];
const LETTER_STEP = 23.8;
const WORD_STEP = 32.7333;

const RING_GLYPHS: { char: string; angle: number }[] = (() => {
  const items: { char: string; angle: number }[] = [];
  let currentAngle = 0;
  WORDS.forEach((word) => {
    for (let i = 0; i < word.length; i++) {
      items.push({ char: word[i], angle: currentAngle });
      currentAngle += i === word.length - 1 ? WORD_STEP : LETTER_STEP;
    }
  });
  return items;
})();

export function KineticWordmark() {
  const logoRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;

    const updateRotation = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const rotation = (scrollY * 0.3) % -360;
      el.style.transform = `rotate(${rotation}deg)`;
    };

    updateRotation();
    window.addEventListener("scroll", updateRotation, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateRotation);
    };
  }, []);

  return (
    <a
      ref={logoRef}
      href="#start"
      aria-label="My Digital World — Home"
      style={{
        transformOrigin: "center center",
        willChange: "transform",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      className="fixed top-[24px] left-[20px] z-50 block h-[96px] w-[96px] text-white mix-blend-difference select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:top-[36px] md:left-[32px] md:h-[120px] md:w-[120px] xl:top-[48px] xl:left-[40px] xl:h-[136px] xl:w-[136px]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 267 267"
        aria-hidden="true"
        className="block h-full w-full fill-current"
      >
        {RING_GLYPHS.map(({ char, angle }, index) => (
          <g
            key={`${char}-${index}`}
            transform={`translate(133.5 133.5) rotate(${angle.toFixed(3)}) translate(0 -113)`}
          >
            <text
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="var(--font-sans-geo), Outfit, Helvetica, Arial, sans-serif"
              fontSize="36"
              fontWeight="600"
            >
              {char}
            </text>
          </g>
        ))}
      </svg>
    </a>
  );
}
