import type { MetadataRoute } from "next";
import { SEED_BLOG_POSTS } from "@/data/seed-posts";
import { UMKM_LIST } from "@/data/village";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/profil",
    "/potensi",
    "/umkm",
    "/peta",
    "/blog",
    "/kontak",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const umkmRoutes = UMKM_LIST.map((u) => ({
    url: `${SITE_URL}/umkm/${u.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = SEED_BLOG_POSTS.filter((p) => p.status === "published").map(
    (p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })
  );

  return [...staticRoutes, ...umkmRoutes, ...blogRoutes];
}
