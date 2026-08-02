import type { MetadataRoute } from "next";
import { siteUrl } from "./root-document";

const languages = {
  en: siteUrl,
  ru: `${siteUrl}/ru`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${siteUrl}/ru`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
