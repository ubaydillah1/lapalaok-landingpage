import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { estimateReadingTime, slugify } from "@/lib/utils";
import type { BlogPost, PostStatus } from "@/types";
import type { BlogRepository, UpsertPostInput } from "./types";

interface SupabasePostRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content_md: string;
  cover_url: string;
  category_slug: string;
  author_name: string;
  status: PostStatus;
  reading_time_min: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

function mapRow(row: SupabasePostRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    contentMd: row.content_md,
    coverUrl: row.cover_url,
    categorySlug: row.category_slug,
    authorName: row.author_name,
    status: row.status,
    readingTimeMin: row.reading_time_min,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const supabaseBlogRepository: BlogRepository = {
  async listPublished() {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data as SupabasePostRow[]).map(mapRow);
  },

  async listAll() {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data as SupabasePostRow[]).map(mapRow);
  },

  async getBySlug(slug: string) {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data ? mapRow(data as SupabasePostRow) : null;
  },

  async getById(id: string) {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return data ? mapRow(data as SupabasePostRow) : null;
  },

  async upsert(input: UpsertPostInput) {
    const supabase = getSupabaseBrowserClient();
    const now = new Date().toISOString();
    const payload = {
      ...(input.id ? { id: input.id } : {}),
      title: input.title.trim(),
      slug: slugify(input.slug || input.title),
      excerpt: input.excerpt.trim(),
      content_md: input.contentMd,
      cover_url: input.coverUrl || "/images/pantai-totaleh.jpg",
      category_slug: input.categorySlug,
      author_name: input.authorName.trim(),
      status: input.status,
      reading_time_min: estimateReadingTime(input.contentMd),
      published_at: input.status === "published" ? now : null,
      updated_at: now,
    };

    const { data, error } = await supabase
      .from("posts")
      .upsert(payload)
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return mapRow(data as SupabasePostRow);
  },

  async toggleStatus(id: string) {
    const current = await this.getById(id);
    if (!current) return null;
    const nextStatus: PostStatus =
      current.status === "published" ? "draft" : "published";
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("posts")
      .update({
        status: nextStatus,
        published_at:
          nextStatus === "published"
            ? current.publishedAt ?? new Date().toISOString()
            : current.publishedAt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return mapRow(data as SupabasePostRow);
  },

  async remove(id: string) {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },
};
