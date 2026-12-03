import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { industries } from "@/lib/industries";
import { buildDate, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = buildDate;
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/industries", 0.8),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.7)),
    page("/locations/kolhapur", 0.8),
    page("/contact", 0.8),
    page("/about", 0.7),
    page("/heat-loss-calculator", 0.6),
    page("/privacy", 0.2, "yearly"),
  ];
}
