import Link from "next/link";
import { LazyMapSection } from "@/components/map/LazyMapSection";
import { Reveal } from "@/components/motion/Reveal";

export function MapPreviewSection() {
  return (
    <section className="border-b border-[#132A3A]/12 bg-[#F5F1E8] py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Peta Wilayah
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Titik penting desa, empat dusun, dan jalur Pantai Totaleh.
            </h2>
          </div>
          <Link
            href="/peta"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
          >
            Buka Peta Layar Penuh
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <LazyMapSection compact />
        </Reveal>
      </div>
    </section>
  );
}
