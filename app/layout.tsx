import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { MainMenuScreen } from "@/components/game-menu/MainMenuScreen";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { AchievementToast } from "@/components/motion/AchievementToast";
import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LocalizedText } from "@/components/ui/LocalizedText";
import { SpotlightCursor } from "@/components/ui/SpotlightCursor";
import { profile } from "@/data/profile";
import { SITE_URL, withBasePath } from "@/lib/constants";
import "./globals.css";
import "./narrative.css";
import "./world-polish.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aditya Fadni Athaullah | Software Developer Portfolio",
    template: "%s | Aditya Fadni Athaullah",
  },
  description:
    "Portfolio of Aditya Fadni Athaullah, an Informatics Engineering student and software developer working with Next.js, backend systems, Firebase, cloud infrastructure, networking, and production web applications.",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${profile.name} Portfolio`,
    title: "Aditya Fadni Athaullah | Software Developer Portfolio",
    description:
      "Production web development, backend systems, cloud infrastructure, and practical software products.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aditya Fadni Athaullah, Software Developer based in Jember, Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Fadni Athaullah | Software Developer Portfolio",
    description: "Production web development, backend systems, cloud infrastructure, and practical software products.",
    images: ["/images/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#151416" },
  ],
};

const themeScript = `
  (() => {
    try {
      const stored = localStorage.getItem("portfolio-theme");
      const preference = stored === "light" || stored === "dark" ? stored : "system";
      const theme = preference === "system"
        ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
        : preference;
      document.documentElement.dataset.theme = theme;
      document.documentElement.dataset.themePreference = preference;
      document.documentElement.style.colorScheme = theme;
      let savedPreferences = {};
      try {
        savedPreferences = JSON.parse(localStorage.getItem("portfolio-game-preferences") || "{}") || {};
      } catch (_) {}
      const systemReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const motion = ["full", "reduced", "minimal", "off"].includes(savedPreferences.motion)
        ? savedPreferences.motion
        : systemReduced ? "reduced" : "full";
      const graphics = ["high", "balanced", "low"].includes(savedPreferences.graphics)
        ? savedPreferences.graphics
        : "balanced";
      document.documentElement.dataset.motion = new URLSearchParams(location.search).get("motion") === "off" ? "off" : systemReduced && motion === "full" ? "reduced" : motion;
      document.documentElement.dataset.graphics = graphics;
      const language = localStorage.getItem("portfolio-language") === "id" ? "id" : "en";
      document.documentElement.dataset.language = language;
      document.documentElement.lang = language;
    } catch (_) {}
  })();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpg`,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jember",
    addressCountry: "Indonesia",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Politeknik Negeri Jember",
  },
  jobTitle: "Software Developer",
  worksFor: {
    "@type": "Organization",
    name: "KandU Campus Platform",
    url: "https://campus.kandu.kr",
  },
  award: [
    "2nd Place, Hackathon DeepTech PLAY IT! PLUS 2026 (Politeknik Negeri Malang)",
    "Best Design UI/UX, Hackathon PENS 2026",
    "Grand Finalist Top 9, GenoHack 2026 (Institut Teknologi Bandung)",
    "Rank #1, English Proficiency Test 2025, Politeknik Negeri Jember (148/150)",
  ],
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Firebase",
    "Laravel",
    "Linux",
    "Nginx",
    "Oracle Cloud",
    "GitHub Actions",
    "Computer networking",
  ],
};

// Escaping "<" keeps a future data change from closing the script tag early.
const jsonLdHtml = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="stylesheet" href={withBasePath("/vendor/mcicons/mcicons.css")} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
      </head>
      <body>
        <MotionProvider />
        <MainMenuScreen />
        <AchievementToast />
        <a className="skip-link" href="#main-content">
          <LocalizedText en="Skip to main content" />
        </a>
        <Navbar />
        {children}
        <Footer />
        <PageTransition />
        <ScrollReveal />
        <SpotlightCursor />
      </body>
    </html>
  );
}
