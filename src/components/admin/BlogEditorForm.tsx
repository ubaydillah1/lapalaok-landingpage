"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowLeft, FloppyDisk } from "@phosphor-icons/react";
import { BLOG_CATEGORIES } from "@/data/village";
import { getBlogRepository } from "@/lib/blog";
import { slugify } from "@/lib/utils";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import type { BlogPost, PostStatus } from "@/types";

const COVER_OPTIONS = [
  { label: "Pantai Totaleh", url: "/images/pantai-totaleh.jpg" },
  { label: "Pesisir Kelapa", url: "/images/hero-totaleh.jpg" },
  { label: "Perahu Nelayan Teri", url: "/images/perikanan-teri.jpg" },
  { label: "Kuliner Jalabiya & Lopes", url: "/images/kuliner-jalabiya.jpg" },
];

export function BlogEditorForm({ initialPost }: { initialPost?: BlogPost }) {
  const router = useRouter();
  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialPost));
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [categorySlug, setCategorySlug] = useState(
    initialPost?.categorySlug ?? BLOG_CATEGORIES[0].slug
  );
  const [authorName, setAuthorName] = useState(
    initialPost?.authorName ?? "Admin Desa Lapa Laok"
  );
  const [coverUrl, setCoverUrl] = useState(
    initialPost?.coverUrl ?? COVER_OPTIONS[0].url
  );
  const [status, setStatus] = useState<PostStatus>(
    initialPost?.status ?? "published"
  );
  const [contentMd, setContentMd] = useState(
    initialPost?.contentMd ??
      "## Judul Bagian\n\nTuliskan isi kabar desa atau liputan potensi di sini..."
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugify(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !excerpt.trim() || !contentMd.trim()) {
      setError("Judul, ringkasan, dan isi artikel wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      await getBlogRepository().upsert({
        id: initialPost?.id,
        title,
        slug,
        excerpt,
        contentMd,
        coverUrl,
        categorySlug,
        authorName,
        status,
      });
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menyimpan artikel."
      );
      setSaving(false);
    }
  };

  return (
    <div>
      <Link
        href="/admin"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#132A3A] hover:text-[#A84520]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Kembali ke Daftar Artikel</span>
      </Link>

      <h1 className="mt-4 font-display text-3xl font-semibold text-[#132A3A]">
        {initialPost ? "Sunting Artikel" : "Tulis Artikel Baru"}
      </h1>

      {error ? (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-[#A84520]/40 bg-[#A84520]/10 p-3.5 text-sm font-medium text-[#A84520]"
        >
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
        <div className="grid gap-6 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="post-title"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Judul Artikel
            </label>
            <input
              id="post-title"
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Contoh: Panen Kelapa & Aktivitas Pagi di Dusun Todingding"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
            />
          </div>

          <div>
            <label
              htmlFor="post-slug"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Slug URL
            </label>
            <input
              id="post-slug"
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(e.target.value);
              }}
              placeholder="panen-kelapa-dusun-todingding"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 font-mono text-base text-[#132A3A]"
            />
          </div>

          <div>
            <label
              htmlFor="post-category"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Kategori
            </label>
            <select
              id="post-category"
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
            >
              {BLOG_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="post-author"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Nama Penulis
            </label>
            <input
              id="post-author"
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
            />
          </div>

          <div>
            <label
              htmlFor="post-status"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Status Publikasi
            </label>
            <select
              id="post-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PostStatus)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
            >
              <option value="published">Terbit (Tampil di Blog Publik)</option>
              <option value="draft">Draf (Disimpan Sementara)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="post-cover"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Foto Sampul Artikel
            </label>
            <select
              id="post-cover"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
            >
              {COVER_OPTIONS.map((opt) => (
                <option key={opt.url} value={opt.url}>
                  {opt.label} ({opt.url})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="post-excerpt"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Ringkasan Singkat (Tampil di Kartu &amp; Meta Deskripsi SEO)
            </label>
            <textarea
              id="post-excerpt"
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Ringkasan satu atau dua kalimat mengenai isi artikel..."
              className="mt-1.5 w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 p-3.5 text-base text-[#132A3A]"
            />
          </div>
        </div>

        <Tabs.Root
          defaultValue="write"
          className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#132A3A]/12 pb-4">
            <label
              htmlFor="post-content"
              className="text-sm font-semibold text-[#132A3A]"
            >
              Konten Artikel (Format Markdown)
            </label>
            <Tabs.List className="flex gap-2">
              <Tabs.Trigger
                value="write"
                className="min-h-[40px] rounded-full border border-[#132A3A]/20 px-4 py-1.5 text-xs font-semibold text-[#132A3A] data-[state=active]:border-[#132A3A] data-[state=active]:bg-[#132A3A] data-[state=active]:text-[#F5F1E8]"
              >
                Tulis Markdown
              </Tabs.Trigger>
              <Tabs.Trigger
                value="preview"
                className="min-h-[40px] rounded-full border border-[#132A3A]/20 px-4 py-1.5 text-xs font-semibold text-[#132A3A] data-[state=active]:border-[#132A3A] data-[state=active]:bg-[#132A3A] data-[state=active]:text-[#F5F1E8]"
              >
                Pratinjau Baca
              </Tabs.Trigger>
            </Tabs.List>
          </div>

          <Tabs.Content value="write" className="mt-4">
            <textarea
              id="post-content"
              rows={12}
              value={contentMd}
              onChange={(e) => setContentMd(e.target.value)}
              className="w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/40 p-4 font-mono text-base text-[#132A3A]"
            />
          </Tabs.Content>

          <Tabs.Content value="preview" className="mt-4 rounded-lg bg-[#F5F1E8] p-6">
            <MarkdownRenderer content={contentMd} />
          </Tabs.Content>
        </Tabs.Root>

        <div className="flex justify-end gap-3">
          <Link
            href="/admin"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-6 py-2.5 text-sm font-semibold text-[#132A3A]"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#8E3818] disabled:opacity-60"
          >
            <FloppyDisk size={18} aria-hidden="true" />
            <span>{saving ? "Menyimpan..." : "Simpan Artikel"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
