import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return {
    rules: [
      // Admin and API are private; everything else is indexed.
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/login"] },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
