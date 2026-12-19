import type { MetadataRoute } from "next";
import { VILLAS } from "@/data/seedData";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://liveinluxurystay.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/rooms",
    "/about-us",
    "/contact-us",
    "/list-your-property",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const villaRoutes = VILLAS.map((villa) => ({
    url: `${BASE_URL}/rooms/${villa.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...villaRoutes];
}
