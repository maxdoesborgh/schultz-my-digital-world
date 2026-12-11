import React from "react";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { PurpleBanner } from "@/components/sections/PurpleBanner";
import { GetInTouchSection } from "@/components/sections/GetInTouchSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { CtaDarkSection } from "@/components/sections/CtaDarkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { EditorialFooter } from "@/components/sections/EditorialFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-black">
      {/* Top-left Circular MY DIGITAL WORLD Logo & Floating Nav (mix-blend-difference) */}
      <SiteHeader />

      {/* 1. Fullscreen Real Video Hero */}
      <HeroSection />

      <main id="main-content" className="flex w-full flex-col">
        {/* 2. Paarse Banner 1 (#30:2 — #B699FF) */}
        <PurpleBanner />

        {/* 3. Get in touch (#15:48 — #FFFFFF) */}
        <GetInTouchSection />

        {/* 4. Work (#66:2 — #000000) */}
        <WorkSection />

        {/* 5. Let's talk (#82:47 — #000000) */}
        <CtaDarkSection
          id="lets-talk"
          promptText="Curious how visual systems, motion, and creative code can elevate your brand?"
          buttonLabel="LET’S TALK"
          href="#contact"
        />

        {/* 6. Services (#82:30 — #FFFFFF) */}
        <ServicesSection />

        {/* 7. Workflow (#82:75 — #000000) */}
        <WorkflowSection />

        {/* 8. Let's meet (#82:146 — #000000) */}
        <CtaDarkSection
          id="lets-meet"
          promptText="Ready to turn an ambitious concept into a living digital system?"
          buttonLabel="LET’S MEET"
          href="#contact"
        />

        {/* 9. Paarse Banner 2 (#82:151 — #B699FF) */}
        <PurpleBanner />

        {/* 10. Tools (#85:206 — #FFFFFF) */}
        <ToolsSection />

        {/* 11. Paarse Banner 3 (#88:280 — #B699FF) */}
        <PurpleBanner />

        {/* 12. Studio (#88:328 — #A5F4FF) */}
        <StudioSection />

        {/* 13. Formulier (#89:512 — #7EEBAA) */}
        <ContactFormSection />

        {/* 14. Newsletter (#97:2 — #FFFFFF) */}
        <NewsletterSection />
      </main>

      {/* 15. Schultzschultz-style Pure Black Footer + Bottom Coral Marquee */}
      <EditorialFooter />
    </div>
  );
}
