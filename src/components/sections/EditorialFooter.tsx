import React from "react";

const BOTTOM_BANNER_REPEATS = [0, 1, 2, 3];

export function EditorialFooter() {
  return (
    <footer
      data-surface="dark"
      aria-label="My Digital World — Footer"
      className="w-full bg-black text-white"
    >
      {/* Main Pure Black 3×2 Footer Grid (exact match to Schultzschultz screenshot) */}
      <div className="mx-auto w-full max-w-[1120px] px-6 pt-16 pb-20 md:px-12 md:pt-24 md:pb-24">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-12 md:gap-y-12">
          {/* Row 1, Col 1: Studio Address */}
          <div className="text-[15px] leading-[1.6] font-normal text-white md:text-base">
            <p>My Digital World</p>
            <p>Max Doesborgh</p>
            <p>Eindhoven / Meijel</p>
            <p>The Netherlands</p>
          </div>

          {/* Row 1, Col 2: Direct Contact */}
          <div className="text-[15px] leading-[1.6] font-normal text-white md:text-base">
            <p>Max Doesborgh — Studio</p>
            <p>
              <a
                href="mailto:info@mydigitalworld.nu"
                className="text-white transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:underline"
              >
                info@mydigitalworld.nu
              </a>
            </p>
            <p>
              <a
                href="https://mydigitalworld.nu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:underline"
              >
                www.mydigitalworld.nu
              </a>
            </p>
          </div>

          {/* Row 1, Col 3: Editorial Lockup Badge (matching AGI lockup position & proportions) */}
          <div className="flex flex-col items-start text-white select-none">
            <span
              style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif" }}
              className="text-[34px] leading-[0.92] font-normal tracking-tight text-white"
            >
              MDW
            </span>
            <span className="mt-1.5 text-[9.5px] leading-[1.35] font-medium tracking-[0.16em] uppercase text-white">
              INDEPENDENT
              <br />
              DIGITAL DESIGN
              <br />
              &amp; CREATIVE CODE
              <br />
              STUDIO
            </span>
          </div>

          {/* Row 2, Col 1: Copyright */}
          <div className="flex items-center text-[15px] font-normal text-white md:text-base">
            <p>© My Digital World 2026</p>
          </div>

          {/* Row 2, Col 2: Imprint / GDPR */}
          <div className="flex items-center text-[15px] font-normal text-white md:text-base">
            <a
              href="#imprint"
              className="text-white transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:underline"
            >
              Imprint / GDPR
            </a>
          </div>

          {/* Row 2, Col 3: Exact 4 Solid White Icons (Mail, Instagram, LinkedIn, YouTube) */}
          <div className="flex items-center gap-[18px]">
            <a
              href="mailto:info@mydigitalworld.nu"
              aria-label="Email My Digital World"
              className="inline-flex text-white transition-transform duration-150 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 fill-current"
              >
                <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex text-white transition-transform duration-150 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 448 512"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 fill-current"
              >
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex text-white transition-transform duration-150 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 448 512"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 fill-current"
              >
                <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex text-white transition-transform duration-150 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 576 512"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-9 fill-current"
              >
                <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Coral-Salmon Ticker Strip (#FB837B — exact bar at bottom of Schultzschultz screenshot) */}
      <a
        href="#contact"
        className="block w-full overflow-hidden bg-[#FB837B] py-3 text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <div className="animate-marquee flex whitespace-nowrap will-change-transform">
          <div className="flex shrink-0 items-center gap-10 pr-10">
            {BOTTOM_BANNER_REPEATS.map((idx) => (
              <span
                key={`fa-${idx}`}
                aria-hidden={idx > 0 ? "true" : undefined}
                className="flex items-center gap-10 text-xl font-bold uppercase tracking-tight text-black md:text-[26px]"
              >
                <span>CREATIVE CODING &amp; DESIGN SYSTEMS</span>
                <span>START YOUR PROJECT NOW!</span>
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {BOTTOM_BANNER_REPEATS.map((idx) => (
              <span
                key={`fb-${idx}`}
                className="flex items-center gap-10 text-xl font-bold uppercase tracking-tight text-black md:text-[26px]"
              >
                <span>CREATIVE CODING &amp; DESIGN SYSTEMS</span>
                <span>START YOUR PROJECT NOW!</span>
              </span>
            ))}
          </div>
        </div>
      </a>
    </footer>
  );
}
