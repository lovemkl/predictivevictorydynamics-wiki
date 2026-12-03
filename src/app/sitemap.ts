import type { MetadataRoute } from "next";
import { getAllContentPaths } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://predictivevictorydynamics.wiki";
  const contentPaths = await getAllContentPaths("en");
  const dynamicPaths = contentPaths.map((item) => `/${[item.contentType, ...item.slug].join("/")}`);
  const paths = ["/", ...dynamicPaths];
  const lastModified = new Date("2026-12-03T00:00:00Z");

  return paths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
  }));
}
