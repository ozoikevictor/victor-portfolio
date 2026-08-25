import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://victor-portfolio.vercel.app";
  const routes = [
    "",
    "/about",
    "/projects",
    "/services",
    "/blog",
    "/blog/full-stack-foundations",
    "/blog/testing-that-protects-users",
    "/blog/ai-assisted-development",
    "/blog/lessons-from-building-products",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
