import React from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { MotionPreset } from "@/components/ui/ShowreelContext";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const WORK_SEGMENTS: VfTextSegment[] = [
  { text: "We design across media, from distinctive " },
  { text: "visual identities", highlight: true },
  { text: " and " },
  { text: "kinetic typography", highlight: true },
  { text: " to " },
  { text: "interactive WebGL", highlight: true },
  { text: " platforms and " },
  { text: "film.", highlight: true },
];

const WORK_CASES: {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  preset: MotionPreset;
  videoSrc?: string;
  videoFallbackSrc?: string;
}[] = [
  {
    id: "01",
    title: "SYNC // Level 03",
    subtitle: "Interactive WebGL & Multi-Touch Installation",
    year: "2026",
    preset: "sync-installation",
    videoSrc: "/videos/network.mp4",
    videoFallbackSrc: "https://assets.mixkit.co/videos/31510/31510-720.mp4",
  },
  {
    id: "02",
    title: "Typography Under Pressure",
    subtitle: "Kinetic Typography & Shaders",
    year: "2026",
    preset: "type-pressure",
  },
  {
    id: "03",
    title: "My Digital World // Visual System",
    subtitle: "Swiss Minimalist Brand & Web Architecture",
    year: "2025",
    preset: "visual-system",
    videoSrc: "/videos/cubes.mp4",
    videoFallbackSrc: "https://assets.mixkit.co/videos/31497/31497-720.mp4",
  },
];

export function WorkSection() {
  return (
    <section
      id="work"
      data-surface="dark"
      aria-labelledby="work-heading"
      className="w-full bg-[#0F0F0F] pt-24 pb-16 text-white md:pt-36 md:pb-24 lg:pt-[190px] lg:pb-[110px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-14 px-6 md:px-12 lg:gap-20">
        <EditorialRow
          title="Work"
          headingId="work-heading"
          vfSegments={WORK_SEGMENTS}
          surface="dark"
        />

        {/* Responsive 3-column grid (#66:7 Projects) with staggered scroll reveal */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WORK_CASES.map((project, idx) => (
            <article key={project.id} className="flex w-full flex-col gap-3">
              <MediaPlaceholder
                label={project.title}
                subtitle={project.subtitle}
                year={project.year}
                preset={project.preset}
                videoSrc={project.videoSrc}
                videoFallbackSrc={project.videoFallbackSrc}
                surface="dark"
                aspectClass="aspect-video"
                delayMs={idx * 120}
              />
              <ScrollReveal delayMs={idx * 120 + 80}>
                <div className="flex items-start justify-between gap-4 border-t border-white/15 pt-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-lg font-normal tracking-tight text-white md:text-xl">
                      {project.title}
                    </h3>
                    <p className="text-sm font-light text-white/65">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-white/50">
                    {project.year}
                  </span>
                </div>
              </ScrollReveal>
            </article>
          ))}
        </div>

        {/* More work button */}
        <ScrollReveal className="flex justify-center pt-2">
          <PillButton
            label="MORE WORK"
            href="#tools"
            size="compact"
            surface="dark"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
