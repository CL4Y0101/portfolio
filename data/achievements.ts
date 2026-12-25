import type { Achievement } from "@/lib/types";

/** Unlocked as a toast after the first world-entry intro; referenced by AchievementToast. */
export const bestUiUxAchievement: Achievement = {
  title: "Best Design UI/UX",
  issuer: "Hackathon PENS 2026",
  date: "October 2026",
  detail: "Awarded for the Tessera project with team Positif dan Professional.",
  featured: true,
};

export const achievements: Achievement[] = [
  bestUiUxAchievement,
  {
    title: "English Proficiency Test — Rank #1",
    issuer: "Politeknik Negeri Jember, 2025",
    date: "April 2025",
    detail: "Score: 148 / 150",
    featured: true,
  },
  {
    title: "Computer and Network Engineering Competency Certification",
    issuer: "LSP · Vocational school competency certification",
    detail: "Verified vocational competency in computer and network engineering.",
  },
  {
    title: "Achievement-Based Admission",
    issuer: "Politeknik Negeri Jember",
    detail: "Admitted through the SNBP achievement-based admission pathway.",
  },
  {
    title: "Grand Finalist, Top 9",
    issuer: "GenoHack 2026 · Institut Teknologi Bandung",
    date: "October 2026",
    detail: "AquaSeq eDNA shrimp-disease early warning, with team Disubmit Kok Tir Aman Ajah.",
    featured: true,
  },
  {
    title: "2nd Place, Digitalisasi AI pada Industrialisasi",
    issuer: "Play IT! PLUS Hackathon Deeptech, Politeknik Negeri Malang",
    date: "November 2026",
    detail:
      "MilkGraph, an AI-assisted production planning and traceability system for dairy manufacturing, with team MILITANT WARRIORS.",
    featured: true,
  },
  {
    title: "1st Place, Duluin Innovation Summit 2026",
    issuer: "Duluin Innovation Summit 2026, Bandung",
    date: "23 December 2026",
    detail: "Team PANTARA (O2G Imperial). Faculty advisor: Aji Seto Arifianto.",
    featured: true,
  },
];

export const leadership = {
  title: "Cohort Lead / Ketua Angkatan",
  organization: "Politeknik Negeri Jember",
  description:
    "Coordinating communication and collaboration across the Informatics Engineering cohort while balancing academic and technical project responsibilities.",
};

export type LocalText = { en: string; id: string };

export type AchievementArchiveFile = {
  name: LocalText;
  meta?: LocalText;
  image?: string;
  lockedNote?: LocalText;
};

export type AchievementArchive = {
  label: LocalText;
  meta?: LocalText;
  status?: LocalText;
  tone?: "light" | "dark";
  cover?: string;
  files: AchievementArchiveFile[];
};

/** Evidence folders rendered under the achievements grid: one folder per event. */
export const achievementArchives: AchievementArchive[] = [
  {
    label: { en: "Hackathon PENS 2026", id: "Hackathon PENS 2026" },
    meta: {
      en: "Best Design UI/UX + Finalist · Tessera · Surabaya, 9 to 10 Oct 2026",
      id: "Best Design UI/UX + Finalist · Tessera · Surabaya, 9 s/d 10 Okt 2026",
    },
    status: { en: "UNLOCKED", id: "TERBUKA" },
    tone: "light",
    cover: "/images/achievements/pens-cert-best-ui-ux.png",
    files: [
      {
        name: { en: "Best Design UI/UX certificate", id: "Sertifikat Best Design UI/UX" },
        meta: { en: "Special award", id: "Penghargaan khusus" },
        image: "/images/achievements/pens-cert-best-ui-ux.png",
      },
      {
        name: { en: "Finalist certificate", id: "Sertifikat Finalist" },
        meta: { en: "Hackathon PENS 2026", id: "Hackathon PENS 2026" },
        image: "/images/achievements/pens-cert-finalist.png",
      },
      {
        name: { en: "Team photo at the backdrop (1)", id: "Foto tim di backdrop (1)" },
        meta: { en: "Team Positif dan Professional", id: "Tim Positif dan Professional" },
        image: "/images/achievements/pens-team-1.jpg",
      },
      {
        name: { en: "Team photo at the backdrop (2)", id: "Foto tim di backdrop (2)" },
        meta: { en: "Team Positif dan Professional", id: "Tim Positif dan Professional" },
        image: "/images/achievements/pens-team-2.jpg",
      },
    ],
  },
  {
    label: { en: "GenoHack 2026 · ITB", id: "GenoHack 2026 · ITB" },
    meta: {
      en: "Grand Finalist, Top 9 · AquaSeq · Bandung, 23 to 25 Oct 2026",
      id: "Grand Finalist 9 Besar · AquaSeq · Bandung, 23 s/d 25 Okt 2026",
    },
    status: { en: "GRAND FINALIST", id: "GRAND FINALIST" },
    tone: "dark",
    cover: "/images/achievements/genohack-cert.jpg",
    files: [
      {
        name: { en: "GenoHack certificate", id: "Sertifikat GenoHack" },
        meta: { en: "Certificate of Participation, ITB", id: "Sertifikat Partisipasi, ITB" },
        image: "/images/achievements/genohack-cert.jpg",
      },
      {
        name: { en: "Final day group photo", id: "Foto bersama final day" },
        meta: { en: "ITB auditorium", id: "Auditorium ITB" },
        image: "/images/achievements/genohack-group.jpg",
      },
      {
        name: { en: "Team with their liaison officer", id: "Tim bareng LO pendamping" },
        meta: { en: "In front of the GenoHack screen", id: "Di depan layar GenoHack" },
        image: "/images/achievements/genohack-team-lo.jpg",
      },
      {
        name: { en: "The five-person team", id: "Tim berlima" },
        meta: { en: "Green jackets, GenoHack screen", id: "Jaket hijau, layar GenoHack" },
        image: "/images/achievements/genohack-team.jpg",
      },
    ],
  },
  {
    label: { en: "PLAY IT! PLUS 2026", id: "PLAY IT! PLUS 2026" },
    meta: {
      en: "2nd Place · MilkGraph · Malang, 28 Nov 2026",
      id: "Juara 2 · MilkGraph · Malang, 28 Nov 2026",
    },
    status: { en: "2ND PLACE", id: "JUARA 2" },
    tone: "light",
    cover: "/images/achievements/playit-plus-sertifikat-trofi.jpg",
    files: [
      {
        name: { en: "Certificate, prize board, and trophy", id: "Sertifikat, papan hadiah, dan piala" },
        meta: { en: "Team MILITANT WARRIORS", id: "Tim MILITANT WARRIORS" },
        image: "/images/achievements/playit-plus-juara2.jpg",
      },
      {
        name: { en: "Framed certificate and trophy", id: "Sertifikat berbingkai dan piala" },
        meta: { en: "Juara 2, Industrialisasi", id: "Juara 2, Industrialisasi" },
        image: "/images/achievements/playit-plus-sertifikat-trofi.jpg",
      },
      {
        name: { en: "Team selfie with the prize board", id: "Selfie tim bareng papan hadiah" },
        meta: { en: "Final day, Malang", id: "Hari final, Malang" },
        image: "/images/achievements/playit-plus-selfie-tim.jpg",
      },
      {
        name: { en: "On stage with the Polije flag", id: "Di panggung bareng bendera Polije" },
        meta: { en: "Award moment", id: "Momen penyerahan" },
        image: "/images/achievements/playit-plus-panggung.jpg",
      },
      {
        name: { en: "Team photo with the Polije flag", id: "Foto tim bareng bendera Polije" },
        meta: { en: "Team MILITANT WARRIORS", id: "Tim MILITANT WARRIORS" },
        image: "/images/achievements/playit-plus-tim-bendera.jpg",
      },
    ],
  },
];
