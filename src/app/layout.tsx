import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans-geo",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mydigitalworld.nu"),
  title: {
    default:
      "My Digital World — Visual Identity, Motion & Creative Technology Studio",
    template: "%s | My Digital World",
  },
  description:
    "Boutique digital design and creative technology studio by Max Doesborgh. Swiss Minimalist brand identities, scalable Figma design systems, cinematic video production, and interactive WebGL/GSAP web experiences.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mydigitalworld.nu/",
    siteName: "My Digital World",
    title:
      "My Digital World — Visual Identity, Motion & Creative Technology Studio",
    description:
      "Boutique digital design & creative technology studio by Max Doesborgh (Eindhoven / Meijel, NL). Visual identity, Figma systems, film & WebGL/GSAP.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "My Digital World — Digital Design & Creative Technology Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "My Digital World — Visual Identity, Motion & Creative Technology Studio",
    description:
      "Boutique digital design & creative technology studio by Max Doesborgh — Visual Identity, Motion & Creative Coding.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DesignAgency",
  name: "My Digital World",
  url: "https://mydigitalworld.nu",
  email: "info@mydigitalworld.nu",
  description:
    "Boutique digital design and creative technology studio at the intersection of cinematic video production, Swiss Minimalist brand identities, Figma design systems, and interactive web experiences.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Eindhoven / Meijel",
    addressCountry: "NL",
  },
  founder: {
    "@type": "Person",
    name: "Max Doesborgh",
    jobTitle: "Founder & Creative Director",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen w-full overflow-x-clip bg-white font-[family-name:var(--font-sans-geo)] font-light text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:border-2 focus:border-black focus:bg-white focus:px-6 focus:py-3 focus:text-sm focus:font-medium focus:uppercase"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
