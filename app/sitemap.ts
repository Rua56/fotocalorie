import type { MetadataRoute } from "next";
import { PIATTI } from "../lib/piatti";

export default function sitemap(): MetadataRoute.Sitemap {
  const sito = process.env.SITO_URL ?? "https://fotocalorie.vercel.app";
  return [
    { url: `${sito}/`, priority: 1 },
    { url: `${sito}/calorie`, priority: 0.9 },
    ...PIATTI.map((p) => ({ url: `${sito}/calorie/${p.slug}`, priority: 0.8 })),
    { url: `${sito}/creator`, priority: 0.5 },
    { url: `${sito}/contatti`, priority: 0.3 },
    { url: `${sito}/privacy`, priority: 0.2 },
    { url: `${sito}/termini`, priority: 0.2 },
  ];
}
