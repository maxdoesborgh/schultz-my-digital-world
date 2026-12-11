import React from "react";
import { VfRevealText, type VfTextSegment } from "./VfRevealText";
import { ScrollReveal } from "./ScrollReveal";

interface EditorialRowProps {
  title?: string;
  headingId?: string;
  showArrow?: boolean;
  text?: string;
  vfSegments?: VfTextSegment[];
  surface?: "light" | "dark" | "color";
}

export function EditorialRow({
  title,
  headingId,
  showArrow = true,
  text,
  vfSegments,
  surface = "light",
}: EditorialRowProps) {
  const textColor = surface === "dark" ? "text-white" : "text-black";
  const bodyColor = surface === "dark" ? "text-white/90" : "text-black";

  return (
    <div className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="flex items-baseline lg:col-span-4">
        {title ? (
          <h2
            id={headingId}
            className={`inline-flex items-baseline gap-2.5 text-[24px] md:text-[30px] xl:text-[34px] ${textColor}`}
          >
            <span className="section-headline-text">{title}</span>
            {showArrow && (
              <span
                aria-hidden="true"
                className="inline-block font-normal leading-none"
              >
                ↘&#xFE0E;
              </span>
            )}
          </h2>
        ) : (
          <span aria-hidden="true" className="hidden lg:block" />
        )}
      </div>

      <div className="lg:col-span-8">
        {vfSegments ? (
          <VfRevealText segments={vfSegments} surface={surface} />
        ) : text ? (
          <ScrollReveal>
            <p
              className={`text-xl leading-[1.4] font-normal tracking-[-0.01em] md:text-2xl ${bodyColor}`}
            >
              {text}
            </p>
          </ScrollReveal>
        ) : null}
      </div>
    </div>
  );
}
