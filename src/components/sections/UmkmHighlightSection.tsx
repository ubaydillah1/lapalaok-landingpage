"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { UMKM_LIST } from "@/data/village";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { UmkmItem } from "@/types";

const CATEGORIES: Array<"Semua" | UmkmItem["category"]> = [
  "Semua",
  "Kuliner",
  "Olahan Laut",
  "Hasil Bumi",
  "Kerajinan",
];

export function UmkmHighlightSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("Semua");
  const prefersReduced = useReducedMotion();

  const filtered =
    selectedCategory === "Semua"
      ? UMKM_LIST
      : UMKM_LIST.filter((u) => u.category === selectedCategory);

  return (
    <section className="border-b border-[#132A3A]/12 bg-[#ECE6D9]/60 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              UMKM Lokal · Data Contoh Awal
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Produk rumahan warga.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter kategori UMKM"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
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
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout={!prefersReduced}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/umkm/${item.slug}`}
                data-cursor="Pesan"
                className="group grid h-full overflow-hidden rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] transition-colors hover:border-[#A84520] sm:grid-cols-5"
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
                <div className="flex flex-col justify-between p-4 sm:col-span-3 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#A84520]">{item.category}</span>
                      <span className="text-[#3E5260]">{item.dusun}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#132A3A] group-hover:text-[#A84520]">
                      {item.name.replace(" [CONTOH UMKM]", "")}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#3E5260]">
                      {item.shortDesc}
                    </p>
                  </div>
                  <p className="mt-3 font-mono text-xs font-medium text-[#132A3A]">
                    {item.products[0]?.priceRange} · Pesan via WhatsApp
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-7 flex justify-end">
          <Link
            href="/umkm"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#132A3A] px-6 py-2.5 text-sm font-semibold text-[#F5F1E8] transition-colors hover:bg-[#A84520]"
          >
            Semua UMKM
          </Link>
        </div>
      </div>
    </section>
  );
}
