"use client";

import React, { useState } from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const NEWSLETTER_SEGMENTS: VfTextSegment[] = [
  { text: "A monthly look into our " },
  { text: "tools, type & projects.", highlight: true },
];

export function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <section
      id="newsletter"
      data-surface="light"
      aria-labelledby="newsletter-heading"
      className="w-full bg-white pt-24 pb-24 text-black md:pt-36 md:pb-32 lg:pt-[190px] lg:pb-[150px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-6 md:px-12 lg:gap-16">
        {/* Top Row: NEWSLETTER ↘ + Animated Dual-Slant Lead (exact match to schultzschultz.com) */}
        <EditorialRow
          title="Newsletter"
          headingId="newsletter-heading"
          vfSegments={NEWSLETTER_SEGMENTS}
          surface="light"
        />

        {/* Bottom Row: Left Spacer + Right Single-Input Subscription Form (exact match to schultzschultz.com) */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block" />

          <div className="lg:col-span-8">
            <form
              id="newsletter-form"
              onSubmit={handleSubmit}
              className="flex max-w-[560px] flex-col gap-6"
            >
              {/* Single Clean Outlined Email Input */}
              <div>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Email"
                  onChange={() => subscribed && setSubscribed(false)}
                  className="w-full rounded-none border-2 border-[#111111] bg-transparent px-4 py-3 text-[20px] font-light text-[#111111] placeholder:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                />
              </div>

              {/* Opt-in Checkbox Row */}
              <label
                htmlFor="newsletter-optin"
                className="flex cursor-pointer items-start gap-3 text-base leading-snug font-light text-[#111111]"
              >
                <input
                  id="newsletter-optin"
                  name="optIn"
                  type="checkbox"
                  required
                  onChange={() => subscribed && setSubscribed(false)}
                  className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-none border-2 border-black bg-white checked:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                />
                <span>
                  I want to receive updates from My Digital World by email.{" "}
                  <span aria-hidden="true">*</span>
                </span>
              </label>

              {/* Compact Privacy Declaration Row */}
              <div className="flex items-start gap-3.5 text-xs leading-relaxed font-light text-[#111111]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="mt-0.5 h-5 w-5 shrink-0 text-black/70"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <p>
                  By subscribing you agree that your personal data will be
                  processed by My Digital World for sending our newsletter – see
                  our{" "}
                  <a
                    href="#imprint"
                    className="text-[#777777] underline transition-colors hover:text-black"
                  >
                    privacy policy for details.
                  </a>{" "}
                  You can unsubscribe at any time via the link in our emails.
                </p>
              </div>

              {/* Left-aligned SIGN UP Button (matching .sib-button-container on schultzschultz.com) */}
              <div className="flex flex-col items-start gap-4 pt-2">
                <PillButton
                  label="SIGN UP"
                  type="submit"
                  size="large"
                  surface="light"
                />

                {subscribed && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="border border-[#13CE66] bg-[#E7FAF0] px-4 py-2.5 text-base font-normal text-[#085229]"
                  >
                    Your subscription was successful.
                  </p>
                )}
              </div>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
