
import type { MetadataRoute } from "next";

const siteUrl = (
  process.env.SITE_URL ||
  "https://abhijeet-portfolio-2027.vercel.app"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/contact",
      priority: 0.7,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/files",
      priority: 0.5,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/terminal",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/text-editor",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
