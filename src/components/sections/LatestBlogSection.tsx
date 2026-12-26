"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SEED_BLOG_POSTS } from "@/data/seed-posts";
import { BLOG_CATEGORIES } from "@/data/village";
import { getBlogRepository } from "@/lib/blog";
import { formatDateID } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import type { BlogPost } from "@/types";

export function LatestBlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>(SEED_BLOG_POSTS.slice(0, 3));

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const list = await getBlogRepository().listPublished();
        if (active && list.length > 0) {
          setPosts(list.slice(0, 3));
        }
      } catch {
        // Fallback ke seed posts saat mode offline/error sementara
      }
    };
    load();
    window.addEventListener("lapalaok-blog-updated", load);
    return () => {
      active = false;
      window.removeEventListener("lapalaok-blog-updated", load);
    };
  }, []);

  return (
    <section className="border-b border-[#132A3A]/12 bg-[#ECE6D9]/55 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Catatan &amp; Kabar Desa
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Cerita terbaru dari pesisir Dungkek.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
          >
            Semua Artikel Blog
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {posts.map((post, idx) => {
            const categoryName =
              BLOG_CATEGORIES.find((c) => c.slug === post.categorySlug)?.name ??
              post.categorySlug;
            return (
              <Reveal key={post.id} delay={idx * 0.07} className="flex flex-col">
                <article className="group flex flex-1 flex-col">
                  <Link
                    href={`/blog/${post.slug}`}
                    data-cursor="Baca"
                    className="flex flex-1 flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#132A3A]/12 bg-[#ECE6D9]">
                      <Image
                        src={post.coverUrl}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-center gap-3 font-mono text-xs text-[#3E5260]">
                      <span className="text-[#A84520]">{categoryName}</span>
                      <span>·</span>
                      <span>{formatDateID(post.publishedAt)}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#132A3A] group-hover:text-[#A84520]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#3E5260]">
                      {post.excerpt}
                    </p>
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
