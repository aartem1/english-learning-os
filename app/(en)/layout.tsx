import type { Metadata } from "next";
import "../globals.css";
import { RootDocument, siteUrl } from "../root-document";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "English Learning OS — Set up an AI English tutor",
  description:
    "Generate one prompt that sets up an AI English tutor, stores lesson history in Notion, and uses past results to choose what to practise next.",
  alternates: {
    canonical: "/",
    languages: { en: "/", ru: "/ru" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "English Learning OS",
    locale: "en_US",
    alternateLocale: ["ru_RU"],
    title: "English Learning OS — Set up an AI English tutor",
    description:
      "Build an AI English tutor with inspectable learning state, delayed checks, and optional Notion setup.",
  },
  twitter: {
    card: "summary",
    title: "English Learning OS",
    description:
      "Set up an AI English tutor that uses past lesson evidence to plan what comes next.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
