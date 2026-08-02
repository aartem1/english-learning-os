import type { Metadata } from "next";
import "../globals.css";
import { RootDocument, siteUrl } from "../root-document";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "English Learning OS — персональный AI-репетитор английского",
  description:
    "Создайте промпт для AI-репетитора, который хранит историю занятий в Notion и использует прошлые результаты при выборе следующих упражнений.",
  alternates: {
    canonical: "/ru",
    languages: { en: "/", ru: "/ru" },
  },
  openGraph: {
    type: "website",
    url: "/ru",
    siteName: "English Learning OS",
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    title: "English Learning OS — персональный AI-репетитор английского",
    description:
      "Настройте AI-репетитора с проверяемой историей прогресса, повторными проверками и интеграцией с Notion.",
  },
  twitter: {
    card: "summary",
    title: "English Learning OS",
    description:
      "Создайте AI-репетитора, который использует результаты прошлых уроков при выборе следующих заданий.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RussianLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="ru">{children}</RootDocument>;
}
