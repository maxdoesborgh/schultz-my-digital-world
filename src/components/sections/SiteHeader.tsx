"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { KineticWordmark } from "@/components/ui/KineticWordmark";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Workflow", href: "#workflow" },
  { label: "Tools", href: "#tools" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Port of schultzschultz.com custom easeInOutCubic anchor scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const dest = document.querySelector(href);
      if (!dest) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      e.preventDefault();
      const startY = window.scrollY;
      const targetY = startY + dest.getBoundingClientRect().top;
      const distance = targetY - startY;
      if (Math.abs(distance) < 5) return;

      const duration = 850;
      let startTime: number | null = null;

      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = easeInOutCubic(progress);
        window.scrollTo({
          top: Math.round(startY + distance * eased),
          behavior: "auto",
        });
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <header>
      {/* Fixed Circular Top-Left Wordmark */}
      <KineticWordmark />

      {/* Desktop Top-Right Floating Navigation (light weight 300 + wide tracking like schultzschultz.com) */}
      <nav
        aria-label="Main navigation"
        className="fixed top-[54px] right-[40px] z-50 hidden text-white mix-blend-difference xl:block"
      >
        <ul className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[20px] font-light uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tablet & Mobile Top-Right Menu Trigger (prevents horizontal nav collision on <1280px just like schultzschultz.com) */}
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="fixed top-[34px] right-[20px] z-50 inline-flex h-11 w-11 items-center justify-center text-white mix-blend-difference focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:top-[44px] md:right-[40px] xl:hidden cursor-pointer"
      >
        {menuOpen ? (
          <X className="h-8 w-8 stroke-[1.75]" aria-hidden="true" />
        ) : (
          <Menu className="h-8 w-8 stroke-[1.75]" aria-hidden="true" />
        )}
      </button>

      {/* Fullscreen Navigation Overlay */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-center bg-black px-8 text-white xl:hidden"
        >
          <ul className="flex flex-col items-center gap-7 text-center">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-[34px] font-light uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-65 md:text-[42px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
