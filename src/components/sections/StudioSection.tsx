"use client";

import React, { useState } from "react";
import Image from "next/image";
import { withBasePath } from "@/lib/basePath";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { KineticCanvas } from "@/components/ui/KineticCanvas";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const STUDIO_SEGMENTS: VfTextSegment[] = [
  { text: "From Eindhoven & Meijel,", highlight: true },
  {
    text: " we craft distinctive visual identities, motion, and interactive digital systems for ambitious clients.",
  },
];

const ACCORDION_ITEMS = [
  {
    id: "brand-design-systems",
    title: "Brand & Design Systems",
    intro: "Core identity & system deliverables",
    points: [
      "Swiss Minimalist Brand Identities & Art Direction",
      "Custom Typographic Hierarchies & Variable Type Rules",
      "Multi-Brand Figma Token & Auto-Layout Libraries",
      "Digital Guidelines & Living Brand Manuals",
    ],
  },
  {
    id: "creative-coding-interaction",
    title: "Creative Coding & Interaction",
    intro: "Interactive web & spatial engineering",
    points: [
      "Next.js & TypeScript Production Architectures",
      "GSAP, requestAnimationFrame & Scroll Choreography",
      "WebGL, GLSL Shaders & Three.js Installations",
      "Bespoke Browser-Based Design Tools",
    ],
  },
  {
    id: "video-motion-production",
    title: "Video & Motion Production",
    intro: "Cinematic film & motion graphics",
    points: [
      "Concepting, Camera & Lighting Direction",
      "High-Contrast Kinetic Typography & Title Sequences",
      "Showreels, Product Launches & Brand Films",
      "Multi-Screen Exhibition & Event Visuals",
    ],
  },
  {
    id: "ai-driven-web-workflows",
    title: "AI-Driven Web Workflows",
    intro: "Modern design-to-code pipelines",
    points: [
      "Structured Figma-to-Production Code Workflows",
      "Custom Generative Visual & Motion Pipelines",
      "Performance, SEO & Core Web Vitals Optimization",
      "Workshops & Technical Design Consulting",
    ],
  },
];

function SmallCircularPlusIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.75px] border-black transition-transform duration-300 ease-out ${
        open ? "rotate-45" : "rotate-0"
      }`}
    >
      <span className="absolute h-[1.75px] w-4 bg-black" />
      <span className="absolute h-4 w-[1.75px] bg-black" />
    </span>
  );
}

function CircularPlusIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-black transition-transform duration-300 ease-out md:h-11 md:w-11 ${
        open ? "rotate-45" : "rotate-0"
      }`}
    >
      <span className="absolute h-[2px] w-5 bg-black" />
      <span className="absolute h-5 w-[2px] bg-black" />
    </span>
  );
}

export function StudioSection() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    "brand-design-systems"
  );
  const [founderBioOpen, setFounderBioOpen] = useState(false);
  const [networkBioOpen, setNetworkBioOpen] = useState(false);

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="studio"
      data-surface="light"
      aria-labelledby="studio-heading"
      className="w-full bg-[#A5F4FF] pt-24 pb-20 text-black md:pt-36 md:pb-28 lg:pt-[190px] lg:pb-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-16 px-6 md:px-12 lg:gap-24">
        {/* Title & Variable-Slant Intro */}
        <EditorialRow
          title="Studio"
          headingId="studio-heading"
          vfSegments={STUDIO_SEGMENTS}
          surface="color"
        />

        {/* Right-aligned Team Portraits Grid (1:1 square portraits like schultzschultz.com) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {/* Portrait 1: Max Doesborgh (B&W studio portrait multiplied directly onto #A5F4FF cyan) */}
            <ScrollReveal delayMs={0}>
              <article className="flex flex-col gap-3.5">
                <div className="relative aspect-square w-full overflow-hidden bg-[#A5F4FF]">
                  <Image
                    src={withBasePath("/images/max-doesborgh-bw.jpg")}
                    alt="Max Doesborgh — Founder & Creative Director of My Digital World"
                    width={800}
                    height={800}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 380px"
                    className="h-full w-full object-cover object-top mix-blend-multiply transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-col items-start gap-2.5 pt-0.5">
                  <div className="flex flex-col text-[18px] leading-[1.35] text-black md:text-[19px]">
                    <h3 className="font-semibold tracking-tight">
                      Max Doesborgh
                    </h3>
                    <p className="font-normal">Founder</p>
                    <p className="font-normal">Creative Director</p>
                  </div>

                  <button
                    type="button"
                    aria-expanded={founderBioOpen}
                    aria-controls="profile-bio-max"
                    aria-label={`${
                      founderBioOpen ? "Hide" : "Show"
                    } bio for Max Doesborgh`}
                    onClick={() => setFounderBioOpen((prev) => !prev)}
                    className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
                  >
                    <SmallCircularPlusIcon open={founderBioOpen} />
                  </button>
                </div>

                <div
                  id="profile-bio-max"
                  className={`grid transition-all duration-500 ease-out ${
                    founderBioOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-black/25 pt-3 text-base leading-relaxed font-normal text-black">
                      Founder of My Digital World. Combines cinematic video
                      production, Swiss Minimalist brand systems in Figma, and
                      interactive frontend engineering (Next.js, GSAP &amp;
                      WebGL) into one cohesive creative practice.
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            {/* Portrait 2: Studio Network & Collaborators (multiplied directly onto #A5F4FF cyan) */}
            <ScrollReveal delayMs={140}>
              <article className="flex flex-col gap-3.5">
                <div className="relative aspect-square w-full overflow-hidden bg-[#A5F4FF]">
                  <KineticCanvas
                    preset="portrait-network"
                    className="mix-blend-multiply"
                  />
                </div>

                <div className="flex flex-col items-start gap-2.5 pt-0.5">
                  <div className="flex flex-col text-[18px] leading-[1.35] text-black md:text-[19px]">
                    <h3 className="font-semibold tracking-tight">
                      Studio Network
                    </h3>
                    <p className="font-normal">Selected Specialists</p>
                    <p className="font-normal">3D, Sound &amp; Type</p>
                  </div>

                  <button
                    type="button"
                    aria-expanded={networkBioOpen}
                    aria-controls="profile-bio-network"
                    aria-label={`${
                      networkBioOpen ? "Hide" : "Show"
                    } details for Studio Network`}
                    onClick={() => setNetworkBioOpen((prev) => !prev)}
                    className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
                  >
                    <SmallCircularPlusIcon open={networkBioOpen} />
                  </button>
                </div>

                <div
                  id="profile-bio-network"
                  className={`grid transition-all duration-500 ease-out ${
                    networkBioOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-black/30 pt-3 text-base leading-relaxed font-light text-black">
                      Curated network of independent 3D artists, sound
                      designers, and creative technologists assembled on demand
                      for large-scale installations and brand productions.
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>

        {/* Studio Secondary Copy, Video, Accordion & CTA */}
        <div className="flex flex-col gap-16 lg:gap-24">
          <EditorialRow
            text="Working directly with founders, marketing teams, and cultural organizations — without agency layers — every project maintains a unified creative and technical vision."
            surface="color"
          />

          {/* Right-aligned Studio Video */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8 lg:col-start-5">
              <MediaPlaceholder
                label="My Digital World — Eindhoven / Meijel Studio Reel"
                videoSrc="/videos/hero.mp4"
                videoFallbackSrc="https://assets.mixkit.co/videos/31751/31751-720.mp4"
                surface="cyan"
                aspectClass="aspect-video"
              />
            </div>
          </div>

          {/* Interactive 4-item Schultzschultz-style Accordion */}
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
            <div className="border-t-2 border-black lg:col-span-8 lg:col-start-5">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openAccordion === item.id;
                const panelId = `accordion-panel-${item.id}`;
                const triggerId = `accordion-trigger-${item.id}`;

                return (
                  <div key={item.id} className="border-b-2 border-black">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleAccordion(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-normal uppercase tracking-wide text-black transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:text-2xl cursor-pointer"
                      >
                        <span>{item.title}</span>
                        <CircularPlusIcon open={isOpen} />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-7 text-base leading-relaxed font-light text-black md:text-lg">
                          <p className="mb-3 font-medium">{item.intro}</p>
                          <ul className="list-disc space-y-1.5 pl-5">
                            {item.points.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Bottom CTA */}
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-start gap-10 lg:col-span-8 lg:col-start-5">
              <p className="text-xl leading-relaxed font-normal text-black md:text-2xl">
                We love sharing our craft and collaborating on ambitious digital
                experiences.
                <br />
                If you want to start a project, commission, or creative
                partnership …
              </p>
              <PillButton
                label="REACH OUT"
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
