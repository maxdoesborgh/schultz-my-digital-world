import React from "react";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const INTRO_SEGMENTS: VfTextSegment[] = [
  { text: "My Digital World is a studio by " },
  { text: "Max Doesborgh", highlight: true },
  { text: " crafting " },
  { text: "visual identities,", highlight: true },
  { text: " scalable " },
  { text: "Figma systems,", highlight: true },
  { text: " cinematic " },
  { text: "film", highlight: true },
  { text: " and interactive " },
  { text: "WebGL & web", highlight: true },
  { text: " experiences." },
];

export function GetInTouchSection() {
  return (
    <section
      id="get-in-touch"
      data-surface="light"
      aria-label="Studio positioning and direct contact links"
      className="w-full bg-white pt-24 pb-20 md:pt-36 md:pb-28 lg:pt-[190px] lg:pb-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-14 px-6 md:px-12 lg:gap-20">
        <EditorialRow vfSegments={INTRO_SEGMENTS} surface="light" />

        <ScrollReveal delayMs={120}>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Social Icons (#66:79: Mail, Instagram, LinkedIn) */}
            <div className="flex items-center gap-3 lg:col-span-4">
              <a
                href="mailto:info@mydigitalworld.nu"
                aria-label="Email info@mydigitalworld.nu"
                className="inline-flex h-11 w-11 items-center justify-center bg-black text-white transition-transform duration-200 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <Mail className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="My Digital World on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center bg-black text-white transition-transform duration-200 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <Instagram className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="My Digital World on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center bg-black text-white transition-transform duration-200 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <Linkedin className="h-5 w-5 stroke-[2]" aria-hidden="true" />
              </a>
            </div>

            {/* Right-column GET IN TOUCH button */}
            <div className="flex justify-start lg:col-span-8">
              <PillButton
                label="GET IN TOUCH"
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
