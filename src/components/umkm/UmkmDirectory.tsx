"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { UMKM_LIST } from "@/data/village";
import { cn } from "@/lib/utils";
import type { UmkmItem } from "@/types";

const CATEGORIES: Array<"Semua" | UmkmItem["category"]> = [
  "Semua",
  "Kuliner",
  "Olahan Laut",
  "Hasil Bumi",
  "Kerajinan",
];

export function UmkmDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UMKM_LIST.filter((item) => {
      const matchCat = category === "Semua" || item.category === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.dusun.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="mt-10">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="relative flex-1">
          <label htmlFor="umkm-search" className="sr-only">
            Cari nama UMKM, produk, atau dusun
          </label>
          <MagnifyingGlass
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3E5260]"
          />
          <input
            id="umkm-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari jajanan, teri, gula siwalan, atau dusun..."
            className="min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/60 pl-10 pr-4 text-base text-[#132A3A] placeholder:text-[#3E5260]"
          />
        </div>

        <div
          role="group"
          aria-label="Filter kategori UMKM"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={cn(
                  "min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#132A3A] text-[#F5F1E8]"
                    : "border border-[#132A3A]/20 bg-[#F5F1E8] text-[#132A3A] hover:border-[#A84520]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-10 text-center">
          <p className="font-display text-xl font-semibold text-[#132A3A]">
            Tidak ada UMKM yang cocok dengan pencarian Anda.
          </p>
          <p className="mt-2 text-sm text-[#3E5260]">
            Kata kunci &ldquo;{query}&rdquo; pada kategori {category} belum
            ditemukan.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
            }}
            className="mt-5 min-h-[44px] rounded-full bg-[#A84520] px-5 py-2 text-sm font-semibold text-[#FFFFFF]"
          >
            Tampilkan Semua UMKM
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/umkm/${item.slug}`}
              data-cursor="Pesan"
              className="group grid overflow-hidden rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] transition-colors hover:border-[#A84520] sm:grid-cols-5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE6D9] sm:col-span-2 sm:aspect-auto">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 260px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:col-span-3">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#A84520]">{item.category}</span>
                    <span className="text-[#3E5260]">{item.dusun}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#132A3A] group-hover:text-[#A84520]">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E5260]">
                    {item.shortDesc}
                  </p>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#132A3A]">
                  Lihat rincian produk &amp; kontak WhatsApp
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
