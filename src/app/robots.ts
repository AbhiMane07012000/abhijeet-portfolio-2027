
import type { MetadataRoute } from "next";

const siteUrl = (
  process.env.SITE_URL ||
  "https://abhijeet-portfolio-2027.vercel.app"
).replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
        ],
      },
    ],

    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
