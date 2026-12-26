import type { BlogPost, PostStatus } from "@/types";

export interface UpsertPostInput {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  contentMd: string;
  coverUrl: string;
  categorySlug: string;
  authorName: string;
  status: PostStatus;
}

export interface BlogRepository {
  listPublished(): Promise<BlogPost[]>;
  listAll(): Promise<BlogPost[]>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  getById(id: string): Promise<BlogPost | null>;
  upsert(input: UpsertPostInput): Promise<BlogPost>;
  toggleStatus(id: string): Promise<BlogPost | null>;
  remove(id: string): Promise<void>;
}
