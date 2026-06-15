import type { MetadataRoute } from "next";
import { absoluteUrl } from "./seo";

const routes = [
  { path: "/", priority: 1 },
  { path: "/projects/tree-cutting", priority: 0.95 },
  { path: "/projects/firewood", priority: 0.8 },
  { path: "/projects/sawmill", priority: 0.8 },
  { path: "/projects/carpentry", priority: 0.8 },
] as const;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
