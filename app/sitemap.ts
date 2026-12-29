import type { MetadataRoute } from "next";
import { eventPages, news } from "@/content/events";
import { programs } from "@/content/programs";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/programs", "/events", "/impact", "/get-involved", "/alumnae", "/about", "/news", "/donate", "/privacy", "/terms", "/accessibility"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...programs.map((p) => ({ url: `${site.url}/programs/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...eventPages.map((e) => ({ url: `${site.url}/events/${e.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...news.map((p) => ({ url: `${site.url}/news/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
