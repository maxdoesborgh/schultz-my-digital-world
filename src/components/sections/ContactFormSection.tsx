"use client";

import React, { useState } from "react";
import { EditorialRow } from "@/components/ui/EditorialRow";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { VfTextSegment } from "@/components/ui/VfRevealText";

const CONTACT_SEGMENTS: VfTextSegment[] = [
  { text: "For projects, collaborations, or inquiries, " },
  { text: "reach out!", highlight: true },
];

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const inputBaseClasses =
    "w-full border-2 border-black bg-transparent px-4 py-3 text-lg font-light text-black placeholder:text-black/85 transition-colors focus:bg-white/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#7EEBAA] md:text-xl";

  return (
    <section
      id="contact"
      data-surface="light"
      aria-labelledby="contact-heading"
      className="w-full bg-[#7EEBAA] pt-24 pb-20 text-black md:pt-36 md:pb-28 lg:pt-[190px] lg:pb-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-6 md:px-12 lg:gap-16">
        {/* Title & Variable-Slant Intro */}
        <EditorialRow
          title="Contact"
          headingId="contact-heading"
          vfSegments={CONTACT_SEGMENTS}
          surface="color"
        />

        {/* Right-aligned *required & Contact Form (matching schultzschultz.com screenshot) */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-3 lg:col-span-8 lg:col-start-5">
            <div className="text-right">
              <span className="text-sm font-normal tracking-wide text-black">
                *required
              </span>
            </div>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-10"
              aria-describedby={submitted ? "contact-form-status" : undefined}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-first-name" className="sr-only">
                    First Name
                  </label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder="First Name*"
                    onChange={() => submitted && setSubmitted(false)}
                    className={inputBaseClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-last-name" className="sr-only">
                    Last Name
                  </label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder="Last Name*"
                    onChange={() => submitted && setSubmitted(false)}
                    className={inputBaseClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Email*"
                    onChange={() => submitted && setSubmitted(false)}
                    className={inputBaseClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="sr-only">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company / Studio"
                    onChange={() => submitted && setSubmitted(false)}
                    className={inputBaseClasses}
                  />
                </div>

                <div className="sm:col-start-1 sm:col-end-2">
                  <label htmlFor="contact-inquiry" className="sr-only">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-inquiry"
                    name="inquiryType"
                    defaultValue="Project"
                    onChange={() => submitted && setSubmitted(false)}
                    className={`${inputBaseClasses} cursor-pointer`}
                  >
                    <option value="Project">Project</option>
                    <option value="Design System">Design System</option>
                    <option value="Motion / Video">Motion / Video</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="sr-only">
                    Project Description
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Short project description / Deliverables / Timeline / Budget range / References*"
                    onChange={() => submitted && setSubmitted(false)}
                    className={`${inputBaseClasses} min-h-[220px] resize-y`}
                  />
                </div>
              </div>

              <div className="flex flex-col items-start gap-4">
                <PillButton
                  label="SEND"
                  type="submit"
                  size="large"
                  surface="mint"
                  className="w-full sm:w-auto sm:min-w-[260px]"
                />

                {submitted && (
                  <p
                    id="contact-form-status"
                    role="status"
                    aria-live="polite"
                    className="border-2 border-black bg-white px-4 py-2 text-base font-normal text-black"
                  >
                    Thank you — My Digital World has received your inquiry.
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
