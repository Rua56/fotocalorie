import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const sito = process.env.SITO_URL ?? "https://fotocalorie.vercel.app";
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/diario"] }], sitemap: `${sito}/sitemap.xml` };
}
