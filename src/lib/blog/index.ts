import { isSupabaseConfigured } from "@/lib/supabase/client";
import { localBlogRepository } from "./local-repo";
import { supabaseBlogRepository } from "./supabase-repo";
import type { BlogRepository } from "./types";

export function getBlogRepository(): BlogRepository {
  if (
    process.env.NEXT_PUBLIC_BLOG_SOURCE === "supabase" &&
    isSupabaseConfigured()
  ) {
    return supabaseBlogRepository;
  }
  return localBlogRepository;
}

export type { BlogRepository, UpsertPostInput } from "./types";
