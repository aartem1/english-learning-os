import type { Metadata } from "next";
import { HomePage } from "../home-page";

export const metadata: Metadata = {
  title: "English Learning OS — персональный AI-репетитор английского",
  description: "Создайте промпт для AI-репетитора, который хранит историю занятий в Notion и использует прошлые результаты при выборе следующих упражнений.",
  alternates: { canonical: "/ru", languages: { en: "/", ru: "/ru" } },
};

export default function RussianHome() {
  return <HomePage locale="ru" />;
}
