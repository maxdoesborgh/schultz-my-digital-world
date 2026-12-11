import React from "react";

const SLOGAN =
  "MY DIGITAL WORLD — VISUAL IDENTITY • CREATIVE CODING • MOTION & WEB •";

const TRACK_ITEMS = [0, 1, 2, 3];

export function PurpleBanner() {
  return (
    <div
      data-surface="light"
      role="region"
      aria-label="My Digital World disciplines marquee"
      className="w-full overflow-hidden bg-[#B699FF] py-3"
    >
      <div className="animate-marquee flex whitespace-nowrap will-change-transform">
        <div className="flex shrink-0 items-center gap-6 pr-6">
          {TRACK_ITEMS.map((index) => (
            <span
              key={`a-${index}`}
              aria-hidden={index > 0 ? "true" : undefined}
              className="text-lg font-medium uppercase tracking-[0.06em] text-black md:text-xl"
            >
              {SLOGAN}
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-6 pr-6"
        >
          {TRACK_ITEMS.map((index) => (
            <span
              key={`b-${index}`}
              className="text-lg font-medium uppercase tracking-[0.06em] text-black md:text-xl"
            >
              {SLOGAN}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
