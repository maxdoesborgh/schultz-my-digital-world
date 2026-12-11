import React from "react";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CtaDarkSectionProps {
  id?: string;
  promptText?: string;
  buttonLabel: string;
  href?: string;
}

export function CtaDarkSection({
  id,
  promptText = "Curious what we can do for you?",
  buttonLabel,
  href = "#contact",
}: CtaDarkSectionProps) {
  return (
    <section
      id={id}
      data-surface="dark"
      aria-label={buttonLabel}
      className="w-full bg-[#0F0F0F] py-16 text-white md:py-24"
    >
      <ScrollReveal className="mx-auto flex w-full max-w-[1120px] flex-col items-center justify-center gap-10 px-6 text-center md:px-12">
        <p className="text-xl font-light tracking-tight text-white md:text-2xl">
          {promptText}
        </p>
        <PillButton
          label={buttonLabel}
          href={href}
          size="large"
          surface="dark"
        />
      </ScrollReveal>
    </section>
  );
}
