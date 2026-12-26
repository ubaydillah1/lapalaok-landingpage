import { SEED_BLOG_POSTS } from "@/data/seed-posts";
import { estimateReadingTime, slugify } from "@/lib/utils";
import type { BlogPost } from "@/types";
import type { BlogRepository, UpsertPostInput } from "./types";

const STORAGE_KEY = "lapalaok_blog_posts_v1";

function readStore(): BlogPost[] {
  if (typeof window === "undefined") {
    return SEED_BLOG_POSTS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BLOG_POSTS));
      return SEED_BLOG_POSTS;
    }
    const parsed = JSON.parse(raw) as BlogPost[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return SEED_BLOG_POSTS;
    }
    return parsed;
  } catch {
    return SEED_BLOG_POSTS;
  }
}

function writeStore(posts: BlogPost[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  window.dispatchEvent(new Event("lapalaok-blog-updated"));
}

export const localBlogRepository: BlogRepository = {
  async listPublished() {
    return readStore()
      .filter((p) => p.status === "published")
      .sort((a, b) =>
        (b.publishedAt ?? b.createdAt).localeCompare(a.publishedAt ?? a.createdAt)
      );
  },

  async listAll() {
    return readStore().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  async getBySlug(slug: string) {
    return readStore().find((p) => p.slug === slug) ?? null;
  },

  async getById(id: string) {
    return readStore().find((p) => p.id === id) ?? null;
  },

  async upsert(input: UpsertPostInput) {
    const posts = readStore();
    const now = new Date().toISOString();
    const cleanSlug = slugify(input.slug || input.title) || `artikel-${Date.now()}`;
    const readingTimeMin = estimateReadingTime(input.contentMd);

    if (input.id) {
      const idx = posts.findIndex((p) => p.id === input.id);
      if (idx !== -1) {
        const existing = posts[idx];
        const updated: BlogPost = {
          ...existing,
          title: input.title.trim(),
          slug: cleanSlug,
          excerpt: input.excerpt.trim(),
          contentMd: input.contentMd,
          coverUrl: input.coverUrl || "/images/pantai-totaleh.jpg",
          categorySlug: input.categorySlug,
          authorName: input.authorName.trim(),
          status: input.status,
          readingTimeMin,
          publishedAt:
            input.status === "published"
              ? existing.publishedAt ?? now
              : existing.publishedAt,
          updatedAt: now,
        };
        posts[idx] = updated;
        writeStore(posts);
        return updated;
      }
    }

    const duplicateSlug = posts.some((p) => p.slug === cleanSlug);
    const finalSlug = duplicateSlug ? `${cleanSlug}-${Date.now().toString().slice(-4)}` : cleanSlug;

    const created: BlogPost = {
      id: `post-${Date.now()}`,
      title: input.title.trim(),
      slug: finalSlug,
      excerpt: input.excerpt.trim(),
      contentMd: input.contentMd,
      coverUrl: input.coverUrl || "/images/pantai-totaleh.jpg",
      categorySlug: input.categorySlug,
      authorName: input.authorName.trim(),
      status: input.status,
      readingTimeMin,
      publishedAt: input.status === "published" ? now : null,
      createdAt: now,
      updatedAt: now,
    };

    writeStore([created, ...posts]);
    return created;
  },

  async toggleStatus(id: string) {
    const posts = readStore();
    const idx = posts.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const now = new Date().toISOString();
    const nextStatus = posts[idx].status === "published" ? "draft" : "published";
    posts[idx] = {
      ...posts[idx],
      status: nextStatus,
      publishedAt:
        nextStatus === "published" ? posts[idx].publishedAt ?? now : posts[idx].publishedAt,
      updatedAt: now,
    };
    writeStore(posts);
    return posts[idx];
  },

  async remove(id: string) {
    const posts = readStore().filter((p) => p.id !== id);
    writeStore(posts);
  },
};
