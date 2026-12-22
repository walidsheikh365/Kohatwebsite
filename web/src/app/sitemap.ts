import type { MetadataRoute } from "next";
import { company } from "@/content/company";

const routes = [
  "",
  "/products",
  "/about",
  "/sustainability",
  "/investors",
  "/investors/financial-reports",
  "/investors/announcements",
  "/investors/shareholder-information",
  "/investors/governance",
  "/careers",
  "/contact",
  "/privacy",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((path) => {
    const en = `${company.siteUrl}${path}`;
    const ur = `${company.siteUrl}/ur${path}`;
    const languages = { "en-PK": en, "ur-PK": ur };
    const changeFrequency = path.startsWith("/investors") ? ("weekly" as const) : ("monthly" as const);
    const priority = path === "" ? 1 : path.startsWith("/investors") ? 0.8 : 0.6;
    return [
      { url: en, changeFrequency, priority, alternates: { languages } },
      { url: ur, changeFrequency, priority: priority * 0.8, alternates: { languages } },
    ];
  });
}
