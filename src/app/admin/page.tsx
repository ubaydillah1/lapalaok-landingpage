"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { MagnifyingGlass, PencilSimple, Plus, Trash } from "@phosphor-icons/react";
import { BLOG_CATEGORIES } from "@/data/village";
import { getBlogRepository } from "@/lib/blog";
import { cn, formatDateID } from "@/lib/utils";
import type { BlogPost } from "@/types";

export default function AdminDashboardPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">(
    "all"
  );
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getBlogRepository().listAll();
      setPosts(list);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat daftar artikel."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    getBlogRepository()
      .listAll()
      .then((list) => {
        if (!active) return;
        setPosts(list);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Gagal memuat daftar artikel."
        );
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [posts, query, statusFilter]);

  const handleToggleStatus = async (post: BlogPost) => {
    await getBlogRepository().toggleStatus(post.id);
    await loadPosts();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await getBlogRepository().remove(deleteTarget.id);
    setDeleteTarget(null);
    await loadPosts();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#132A3A]">
            Daftar Artikel Blog
          </h1>
          <p className="mt-1 text-sm text-[#3E5260]">
            Tambah, sunting, atau ubah status terbit artikel Desa Lapa Laok.
          </p>
        </div>

        <Link
          href="/admin/blog/baru"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
        >
          <Plus size={18} aria-hidden="true" />
          <span>Tulis Artikel Baru</span>
        </Link>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="admin-search" className="sr-only">
            Cari judul artikel
          </label>
          <MagnifyingGlass
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3E5260]"
          />
          <input
            id="admin-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul atau nama penulis..."
            className="min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 pl-10 pr-4 text-base text-[#132A3A]"
          />
        </div>

        <div role="group" aria-label="Filter status artikel" className="flex gap-2">
          {[
            { id: "all", label: "Semua" },
            { id: "published", label: "Terbit" },
            { id: "draft", label: "Draf" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() =>
                setStatusFilter(s.id as "all" | "published" | "draft")
              }
              aria-pressed={statusFilter === s.id}
              className={cn(
                "min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold",
                statusFilter === s.id
                  ? "bg-[#132A3A] text-[#F5F1E8]"
                  : "border border-[#132A3A]/20 bg-[#F5F1E8] text-[#132A3A]"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="mt-6 rounded-xl border border-[#A84520]/40 bg-[#FFFFFF] p-6 text-center">
          <p className="font-semibold text-[#A84520]">{error}</p>
          <button
            type="button"
            onClick={loadPosts}
            className="mt-4 min-h-[44px] rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
          >
            Coba Lagi
          </button>
        </div>
      ) : loading ? (
        <div role="status" className="mt-6 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-[#ECE6D9]" />
          ))}
          <span className="sr-only">Memuat artikel...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-10 text-center">
          <p className="font-display text-xl font-semibold text-[#132A3A]">
            Belum ada artikel pada filter ini
          </p>
          <p className="mt-2 text-sm text-[#3E5260]">
            Mulai tulis artikel baru atau ubah kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[#132A3A]/12 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF]">
          {filtered.map((post) => {
            const catName =
              BLOG_CATEGORIES.find((c) => c.slug === post.categorySlug)?.name ??
              post.categorySlug;
            const isPub = post.status === "published";
            return (
              <div
                key={post.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-semibold",
                        isPub
                          ? "bg-[#264B3A] text-[#FFFFFF]"
                          : "bg-[#ECE6D9] text-[#132A3A]"
                      )}
                    >
                      {isPub ? "Terbit" : "Draf"}
                    </span>
                    <span className="text-[#A84520]">{catName}</span>
                    <span className="text-[#3E5260]">
                      · Diperbarui {formatDateID(post.updatedAt)}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#132A3A]">
                    {post.title}
                  </h2>
                  <p className="mt-1 truncate text-sm text-[#3E5260]">
                    {post.authorName} · /blog/{post.slug}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(post)}
                    className="min-h-[44px] rounded-full border border-[#132A3A]/20 px-4 py-2 text-xs font-semibold text-[#132A3A] hover:border-[#A84520] hover:text-[#A84520]"
                  >
                    {isPub ? "Jadikan Draf" : "Terbitkan"}
                  </button>
                  {isPub ? (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/20 px-4 py-2 text-xs font-semibold text-[#132A3A] hover:border-[#A84520]"
                    >
                      Lihat
                    </Link>
                  ) : null}
                  <Link
                    href={`/admin/blog/${post.id}/edit`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#132A3A] px-4 py-2 text-xs font-semibold text-[#F5F1E8] hover:bg-[#A84520]"
                  >
                    <PencilSimple size={14} aria-hidden="true" />
                    <span>Sunting</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(post)}
                    aria-label={`Hapus artikel ${post.title}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#A84520]/30 text-[#A84520] hover:bg-[#A84520] hover:text-[#FFFFFF]"
                  >
                    <Trash size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog.Root
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#132A3A]/70" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#FFFFFF] p-6 text-[#132A3A] shadow-xl">
            <Dialog.Title className="font-display text-xl font-semibold">
              Hapus Artikel Ini?
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-[#3E5260]">
              Artikel &ldquo;{deleteTarget?.title}&rdquo; akan dihapus dari daftar
              publikasi. Tindakan ini tidak dapat dibatalkan.
            </Dialog.Description>
            <div className="mt-6 flex justify-end gap-3">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="min-h-[44px] rounded-full border border-[#132A3A]/20 px-5 py-2 text-sm font-semibold text-[#132A3A]"
                >
                  Batal
                </button>
              </Dialog.Close>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="min-h-[44px] rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
              >
                Ya, Hapus Artikel
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
