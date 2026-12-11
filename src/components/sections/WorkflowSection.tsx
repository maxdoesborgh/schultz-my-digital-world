import React from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const WORKFLOW_SEGMENTS: VfTextSegment[] = [
  { text: "Every project is a " },
  { text: "chance to invent.", highlight: true },
  { text: " When conventional methods fall short, we engineer new ones in design, motion & code." },
];

const WORKFLOW_PILLARS = [
  {
    id: 1,
    title: "01. Visual Identity & Design Systems",
    body: "Swiss Minimalist brand identities, bespoke typographic hierarchies, and token-driven Figma component libraries engineered for clarity and scale across every touchpoint.",
  },
  {
    id: 2,
    title: "02. Film, Motion & Kinetic Typography",
    body: "High-contrast art direction, cinematic video production, and procedural kinetic typography systems crafted for brand films, showreels, spatial screens, and digital launches.",
  },
  {
    id: 3,
    title: "03. Creative Development & AI Workflows",
    body: "Production-grade Next.js architectures, interactive WebGL/GSAP/Three.js experiences, and custom AI-assisted creative tooling engineered for 60fps performance.",
  },
];

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      data-surface="dark"
      aria-labelledby="workflow-heading"
      className="w-full bg-[#0F0F0F] pt-24 pb-16 text-white md:pt-36 md:pb-24 lg:pt-[190px] lg:pb-[110px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-14 px-6 md:px-12 lg:gap-[72px]">
        {/* Title & Variable-Slant Intro */}
        <EditorialRow
          title="Workflow"
          headingId="workflow-heading"
          vfSegments={WORKFLOW_SEGMENTS}
          surface="dark"
        />

        {/* Full-width Video (#82:120) */}
        <MediaPlaceholder
          label="My Digital World — Integrated Design, Motion & Code Pipeline"
          videoSrc="/videos/network.mp4"
          videoFallbackSrc="https://assets.mixkit.co/videos/31510/31510-720.mp4"
          surface="dark"
          aspectClass="aspect-video"
        />

        {/* 3-Column Core Pillars (#82:125) with staggered scroll reveal */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_PILLARS.map((col, idx) => (
            <ScrollReveal key={col.id} delayMs={idx * 120}>
              <article className="flex flex-col gap-4 border-t border-white/20 pt-5">
                <h3 className="text-lg font-medium uppercase tracking-wide text-white md:text-xl">
                  {col.title}
                </h3>
                <p className="text-base leading-relaxed font-light text-white/80 md:text-lg">
                  {col.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Compact READ MORE button */}
        <ScrollReveal className="flex justify-center">
          <PillButton
            label="READ MORE"
            href="#studio"
            size="compact"
            surface="dark"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
