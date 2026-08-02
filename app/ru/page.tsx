import type { Metadata } from "next";
import { HomePage } from "../home-page";

export const metadata: Metadata = {
  title: "English Learning OS — персональный AI-репетитор английского",
  description: "Создайте систему изучения английского с AI-репетитором и прозрачной памятью в Notion с помощью одного установочного промпта.",
  alternates: { canonical: "/ru", languages: { en: "/", ru: "/ru" } },
};

export default function RussianHome() {
  return <HomePage locale="ru" />;
}
