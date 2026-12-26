"use client";

import { useState } from "react";
import Image from "next/image";
import { POTENTIALS_LIST } from "@/data/village";
import { LightboxDialog } from "@/components/ui/LightboxDialog";
import type { PotentialItem } from "@/types";

export function PotentialsGalleryClient() {
  const [activeImage, setActiveImage] = useState<PotentialItem | null>(null);

  return (
    <>
      <div className="mt-12 space-y-10">
        {POTENTIALS_LIST.map((item, idx) => (
          <article
            key={item.id}
            className="grid items-center gap-8 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-5 sm:p-8 lg:grid-cols-12"
          >
            <div
              className={
                idx % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
              }
            >
              <button
                type="button"
                onClick={() => setActiveImage(item)}
                data-cursor="Lihat"
                aria-label={`Perbesar foto ${item.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#ECE6D9] text-left"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
              <p className="mt-2.5 text-xs text-[#3E5260]">
                {item.imageCaption} (Klik foto untuk memperbesar)
              </p>
            </div>

            <div
              className={
                idx % 2 === 1 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
              }
            >
              <p className="font-mono text-xs text-[#A84520]">
                {item.sector} · {item.locationLabel}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#132A3A]">
                {item.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3E5260]">
                {item.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#132A3A]/12 pt-4 text-sm text-[#132A3A]">
                {item.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <LightboxDialog
        open={Boolean(activeImage)}
        onOpenChange={(open) => {
          if (!open) setActiveImage(null);
        }}
        image={activeImage?.image ?? "/images/pantai-totaleh.jpg"}
        alt={activeImage?.imageAlt ?? ""}
        caption={activeImage?.imageCaption ?? ""}
      />
    </>
  );
}
