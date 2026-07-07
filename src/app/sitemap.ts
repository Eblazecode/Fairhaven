import type { MetadataRoute } from "next";
import { absoluteUrl, fetchApiItems, localArticleUrls, staticPages } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [services, posts] = await Promise.all([fetchApiItems("services"), fetchApiItems("posts")]);

  const urls = [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8
    })),
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      lastModified: service.updatedAt || service.createdAt ? new Date(service.updatedAt || service.createdAt || now) : now,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt || post.createdAt ? new Date(post.updatedAt || post.createdAt || now) : now,
      changeFrequency: "monthly" as const,
      priority: 0.75
    })),
    ...localArticleUrls()
  ];

  return Array.from(new Map(urls.map((item) => [item.url, item])).values());
}
