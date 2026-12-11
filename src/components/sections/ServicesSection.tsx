import React from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const SERVICES_SEGMENTS: VfTextSegment[] = [
  { text: "We craft " },
  { text: "visionary digital design", highlight: true },
  { text: " through a focused blend of motion craft and an " },
  { text: "original technical approach.", highlight: true },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      data-surface="light"
      aria-labelledby="services-heading"
      className="w-full bg-white pt-24 pb-20 text-black md:pt-36 md:pb-28 lg:pt-[190px] lg:pb-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-14 px-6 md:px-12 lg:gap-16">
        {/* Title & Variable-Slant Intro */}
        <EditorialRow
          title="Services"
          headingId="services-heading"
          vfSegments={SERVICES_SEGMENTS}
          surface="light"
        />

        {/* Right-aligned Video Block (#82:48 -> aligned with right editorial column) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8 lg:col-start-5">
            <MediaPlaceholder
              label="Modular Design Systems & Auto-Layout Architecture"
              videoSrc="/videos/cubes.mp4"
              videoFallbackSrc="https://assets.mixkit.co/videos/31497/31497-720.mp4"
              surface="light"
              aspectClass="aspect-video"
            />
          </div>
        </div>

        {/* Follow-up Editorial Copy with Schultzschultz-style inline caps highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8 lg:col-start-5">
            <ScrollReveal className="flex flex-col gap-5 text-xl leading-[1.4] font-light text-black md:text-2xl">
              <p>
                Our custom tailored{" "}
                <strong className="font-semibold uppercase">STRATEGIES</strong>{" "}
                lead to{" "}
                <strong className="font-semibold uppercase">
                  VISUAL IDENTITIES
                </strong>{" "}
                that translate brand values into unmistakable digital and
                filmic presence.
              </p>
              <p>
                We engineer scalable{" "}
                <strong className="font-semibold uppercase">
                  FIGMA DESIGN SYSTEMS
                </strong>
                , cinematic{" "}
                <strong className="font-semibold uppercase">
                  MOTION PRODUCTION
                </strong>
                , and interactive{" "}
                <strong className="font-semibold uppercase">
                  WEBGL EXPERIENCES
                </strong>{" "}
                built to endure.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Want to know more? */}
        <ScrollReveal className="flex flex-col gap-12 pt-4 lg:gap-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col items-start gap-10 lg:col-span-8 lg:col-start-5">
              <p className="text-xl font-normal text-black md:text-2xl">
                Want to know more about our design services?
              </p>
              <PillButton
                label="REACH OUT"
                href="#contact"
                size="large"
                surface="light"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
