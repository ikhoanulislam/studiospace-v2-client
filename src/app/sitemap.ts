import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;

  if (!base) return [];

  const routes = [
    { path: "", priority: 1 },
    { path: "/studios", priority: 0.9 },
    { path: "/events", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    { path: "/host/apply", priority: 0.7 }
  ];

  return routes.map(route => ({
    url: new URL(route.path || "/", base).toString(),
    changeFrequency: "weekly",
    priority: route.priority
  }));
}
