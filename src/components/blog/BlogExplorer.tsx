"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { SEED_BLOG_POSTS } from "@/data/seed-posts";
import { BLOG_CATEGORIES } from "@/data/village";
import { getBlogRepository } from "@/lib/blog";
import { cn, formatDateID } from "@/lib/utils";
import type { BlogPost } from "@/types";

export function BlogExplorer() {
  const [posts, setPosts] = useState<BlogPost[]>(SEED_BLOG_POSTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("semua");

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getBlogRepository().listPublished();
      setPosts(list);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memuat daftar artikel desa."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const sync = () => {
      getBlogRepository()
        .listPublished()
        .then((list) => {
          if (!active) return;
          setPosts(list);
          setLoading(false);
        })
        .catch((err) => {
          if (!active) return;
          setError(
            err instanceof Error
              ? err.message
              : "Gagal memuat daftar artikel desa."
          );
          setLoading(false);
        });
    };
    sync();
    window.addEventListener("lapalaok-blog-updated", sync);
    return () => {
      active = false;
      window.removeEventListener("lapalaok-blog-updated", sync);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat =
        selectedCategory === "semua" || post.categorySlug === selectedCategory;
      const matchQ =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [posts, query, selectedCategory]);

  if (error) {
    return (
      <div className="mt-10 rounded-xl border border-[#A84520]/30 bg-[#FFFFFF] p-8 text-center">
        <p className="font-display text-xl font-semibold text-[#132A3A]">
          Daftar artikel gagal dimuat
        </p>
        <p className="mt-2 text-sm text-[#3E5260]">{error}</p>
        <button
          type="button"
          onClick={loadPosts}
          className="mt-5 min-h-[44px] rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
        >
          Muat Ulang Artikel
        </button>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="relative flex-1">
          <label htmlFor="blog-search" className="sr-only">
            Cari judul atau topik artikel
          </label>
          <MagnifyingGlass
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3E5260]"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel tentang Pantai Totaleh, kuliner, atau dusun..."
            className="min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/60 pl-10 pr-4 text-base text-[#132A3A] placeholder:text-[#3E5260]"
          />
        </div>

        <div
          role="group"
          aria-label="Filter kategori artikel"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("semua")}
            aria-pressed={selectedCategory === "semua"}
            className={cn(
              "min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              selectedCategory === "semua"
                ? "bg-[#132A3A] text-[#F5F1E8]"
                : "border border-[#132A3A]/20 bg-[#F5F1E8] text-[#132A3A] hover:border-[#A84520]"
            )}
          >
            Semua
          </button>
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                aria-pressed={active}
                className={cn(
                  "min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#132A3A] text-[#F5F1E8]"
                    : "border border-[#132A3A]/20 bg-[#F5F1E8] text-[#132A3A] hover:border-[#A84520]"
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div
          role="status"
          className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-xl bg-[#ECE6D9]"
            />
          ))}
          <span className="sr-only">Memuat artikel desa...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-10 text-center">
          <p className="font-display text-xl font-semibold text-[#132A3A]">
            Belum ada artikel yang sesuai
          </p>
          <p className="mt-2 text-sm text-[#3E5260]">
            Tidak ditemukan artikel terbit untuk pencarian Anda. Anda dapat
            mengatur ulang filter atau menulis artikel baru di Panel Admin.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("semua");
            }}
            className="mt-5 min-h-[44px] rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => {
            const catName =
              BLOG_CATEGORIES.find((c) => c.slug === post.categorySlug)?.name ??
              post.categorySlug;
            return (
              <article key={post.id} className="group flex flex-col">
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
                  <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#3E5260]">
                    <span className="text-[#A84520]">{catName}</span>
                    <span>·</span>
                    <span>{formatDateID(post.publishedAt)}</span>
                    <span>·</span>
                    <span>{post.readingTimeMin} mnt</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#132A3A] group-hover:text-[#A84520]">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#3E5260]">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
