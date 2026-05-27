import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wikkafragrances.com";

  const staticPages = [
    { url: "", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/our-story", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/founder", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/solutions", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/scent-marketing", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/industries", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/hotel-fragrance-solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/retail-fragrance-solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/corporate-fragrance-solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/healthcare-fragrance-solutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/airport-fragrance-solutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/mall-fragrance-solutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/home-fragrance-solutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/aromatherapy-solutions", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/signature-fragrances", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/shop", priority: 0.9, changeFrequency: "daily" as const },
    { url: "/case-studies", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/blog", priority: 0.8, changeFrequency: "daily" as const },
    { url: "/testimonials", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/certifications", priority: 0.7, changeFrequency: "yearly" as const },
    { url: "/sustainability", priority: 0.7, changeFrequency: "yearly" as const },
    { url: "/franchise", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/demo", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/support", priority: 0.6, changeFrequency: "monthly" as const },
  ];

  return staticPages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
