import React from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { MotionPreset } from "@/components/ui/ShowreelContext";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const TOOLS_SEGMENTS: VfTextSegment[] = [
  { text: "Explore our custom " },
  { text: "browser-based tools", highlight: true },
  { text: " engineered for procedural " },
  { text: "Swiss grids,", highlight: true },
  { text: " kinetic type & live motion." },
];

const TOOLS_FOLLOWUP =
  "Every internal instrument feeds directly into our client systems, enabling marketing and product teams to generate on-brand motion graphics, layouts, and visual assets in real time.";

const STUDIO_TOOLS: {
  id: string;
  title: string;
  subtitle: string;
  preset: MotionPreset;
}[] = [
  {
    id: "T-01",
    title: "GridEngine // 08pt",
    subtitle: "Procedural Swiss Modular Layout & Ratio Generator",
    preset: "tool-grid",
  },
  {
    id: "T-02",
    title: "KinetiType // Lab",
    subtitle: "Variable Width Axis & Mechanical Step-Easing Specimen",
    preset: "tool-type",
  },
  {
    id: "T-03",
    title: "FrameScan // GL",
    subtitle: "Monochrome Scanline & Shader Displacement Instrument",
    preset: "tool-scan",
  },
];

export function ToolsSection() {
  return (
    <section
      id="tools"
      data-surface="light"
      aria-labelledby="tools-heading"
      className="w-full bg-white pt-24 pb-20 text-black md:pt-36 md:pb-28 lg:pt-[190px] lg:pb-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-14 px-6 md:px-12 lg:gap-20">
        {/* Title & Variable-Slant Intro */}
        <EditorialRow
          title="Tools"
          headingId="tools-heading"
          vfSegments={TOOLS_SEGMENTS}
          surface="light"
        />

        {/* 3-Column Responsive Tools Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDIO_TOOLS.map((tool, idx) => (
            <article key={tool.id} className="flex w-full flex-col gap-3">
              <MediaPlaceholder
                label={tool.title}
                subtitle={tool.subtitle}
                year="2026"
                preset={tool.preset}
                surface="light"
                aspectClass="aspect-video"
                delayMs={idx * 120}
              />
              <ScrollReveal delayMs={idx * 120 + 80}>
                <div className="flex items-start justify-between gap-4 border-t border-black/15 pt-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-lg font-normal tracking-tight text-black md:text-xl">
                      {tool.title}
                    </h3>
                    <p className="text-sm font-light text-black/70">
                      {tool.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-black/50">
                    {tool.id}
                  </span>
                </div>
              </ScrollReveal>
            </article>
          ))}
        </div>

        {/* Follow-up Editorial Copy & CONTACT US */}
        <div className="flex flex-col gap-10">
          <EditorialRow text={TOOLS_FOLLOWUP} surface="light" />
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
            <div className="flex justify-start lg:col-span-8 lg:col-start-5">
              <PillButton
                label="CONTACT US"
                href="#contact"
                size="large"
                surface="light"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
