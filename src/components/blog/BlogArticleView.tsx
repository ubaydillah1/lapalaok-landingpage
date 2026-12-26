"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ShareNetwork } from "@phosphor-icons/react";
import { BLOG_CATEGORIES } from "@/data/village";
import { getBlogRepository } from "@/lib/blog";
import { formatDateID } from "@/lib/utils";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { ReadingProgress } from "./ReadingProgress";
import type { BlogPost } from "@/types";

export function BlogArticleView({
  initialPost,
  slug,
}: {
  initialPost: BlogPost | null;
  slug: string;
}) {
  const [post, setPost] = useState<BlogPost | null>(initialPost);
  const [checking, setChecking] = useState(!initialPost);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const found = await getBlogRepository().getBySlug(slug);
        if (active) {
          setPost(found);
          setChecking(false);
        }
      } catch {
        if (active) setChecking(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  if (checking) {
    return (
      <div
        role="status"
        className="mx-auto max-w-3xl px-5 py-20 sm:px-8"
      >
        <div className="h-6 w-40 animate-pulse rounded bg-[#ECE6D9]" />
        <div className="mt-4 h-12 w-full animate-pulse rounded bg-[#ECE6D9]" />
        <span className="sr-only">Memuat artikel...</span>
      </div>
    );
  }

  if (!post || post.status !== "published") {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-5 py-20 sm:px-8">
        <p className="font-mono text-xs text-[#A84520]">
          ARTIKEL TIDAK DITEMUKAN
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#132A3A] sm:text-4xl">
          Artikel ini tidak tersedia atau masih berstatus draf.
        </h1>
        <p className="mt-3 text-base text-[#3E5260]">
          Periksa kembali tautan artikel atau baca kabar desa terbaru lainnya.
        </p>
        <div className="mt-6">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
          >
            Kembali ke Indeks Blog
          </Link>
        </div>
      </section>
    );
  }

  const categoryName =
    BLOG_CATEGORIES.find((c) => c.slug === post.categorySlug)?.name ??
    post.categorySlug;

  return (
    <>
      <ReadingProgress />
      <article className="bg-[#F5F1E8] pb-20 pt-8 sm:pt-12">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#132A3A] hover:text-[#A84520]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Semua Artikel</span>
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#3E5260]">
              <span className="text-[#A84520]">{categoryName}</span>
              <span>·</span>
              <span>{formatDateID(post.publishedAt)}</span>
              <span>·</span>
              <span>{post.readingTimeMin} menit baca</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#132A3A] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#3E5260]">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#132A3A]/12 py-3.5 text-sm">
              <span className="font-medium text-[#132A3A]">
                Ditulis oleh {post.authorName}
              </span>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#132A3A]/20 bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#132A3A] hover:border-[#A84520]"
              >
                {copiedLink ? (
                  <>
                    <Check size={15} aria-hidden="true" className="text-[#264B3A]" />
                    <span>Tautan Disalin</span>
                  </>
                ) : (
                  <>
                    <ShareNetwork size={15} aria-hidden="true" />
                    <span>Bagikan Tautan</span>
                  </>
                )}
              </button>
            </div>
          </header>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-[#132A3A]/12 bg-[#ECE6D9]">
            <Image
              src={post.coverUrl}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-10">
            <MarkdownRenderer content={post.contentMd} />
          </div>
        </div>
      </article>
    </>
  );
}
