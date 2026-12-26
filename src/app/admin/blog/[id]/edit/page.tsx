"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getBlogRepository } from "@/lib/blog";
import { BlogEditorForm } from "@/components/admin/BlogEditorForm";
import type { BlogPost } from "@/types";

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const found = await getBlogRepository().getById(params.id);
      if (active) {
        setPost(found);
        setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [params.id]);

  if (loading) {
    return (
      <div role="status" className="py-12 text-sm text-[#3E5260]">
        Memuat data artikel...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-8">
        <h1 className="font-display text-2xl font-semibold text-[#132A3A]">
          Artikel tidak ditemukan
        </h1>
        <Link
          href="/admin"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
        >
          Kembali ke Daftar Artikel
        </Link>
      </div>
    );
  }

  return <BlogEditorForm initialPost={post} />;
}
