import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { DocumentTitle } from "@/components/layout/DocumentTitle";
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
import { languageStorageKey } from "@/lib/language";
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

const profileTitle = `${profile.name}, ${profile.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: profileTitle,
    template: "%s | Aditya Fadni Athaullah",
  },
  description:
    "Aditya Fadni Athaullah, open source developer, CTO of K&U Campus Platform, and fifth-semester Informatics Engineering student at Politeknik Negeri Jember.",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${profile.name} Portfolio`,
    title: profileTitle,
    description:
      "Production web development, backend systems, cloud infrastructure, and practical software products.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `Portfolio of ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: profileTitle,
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

const languageScript = `
  (() => {
    let language;
    try {
      language = localStorage.getItem(${JSON.stringify(languageStorageKey)});
    } catch (_) {}
    if (language !== "en" && language !== "id") {
      const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
      language = preferences
        .map((locale) => locale.toLowerCase().split("-")[0])
        .find((locale) => locale === "en" || locale === "id") || "en";
    }
    document.documentElement.dataset.language = language;
    document.documentElement.lang = language;
  })();
`;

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
  jobTitle: ["Open source developer", "CTO"],
  worksFor: {
    "@type": "Organization",
    name: "K&U Campus Platform",
    url: "https://campus.kandu.kr",
  },
  award: [
    "1st Place, Duluin Innovation Summit 2026",
    "2nd Place, Digitalisasi AI pada Industrialisasi, Play IT! PLUS Hackathon Deeptech, Politeknik Negeri Malang",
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
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
      </head>
      <body>
        <DocumentTitle />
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
