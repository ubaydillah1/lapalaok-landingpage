"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DUSUN_LIST, VILLAGE_PROFILE } from "@/data/village";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function ProfileDusunSection() {
  const [activeId, setActiveId] = useState(DUSUN_LIST[0].id);
  const current = DUSUN_LIST.find((d) => d.id === activeId) ?? DUSUN_LIST[0];
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-[#132A3A]/12 bg-[#ECE6D9]/65 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Profil Wilayah
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Empat dusun di tepi dua perairan.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3E5260]">
              Berbatasan langsung dengan Laut Jawa di timur dan Selat Madura di
              selatan, berjarak ±30 km dari pusat Kota Sumenep.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#132A3A]/12 py-4 text-sm">
              <div>
                <dt className="text-xs text-[#3E5260]">Estimasi Warga</dt>
                <dd className="mt-0.5 font-semibold text-[#132A3A] tabular-nums">
                  {VILLAGE_PROFILE.estimatedPopulation.total}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#3E5260]">Ketinggian</dt>
                <dd className="mt-0.5 font-semibold text-[#132A3A]">
                  {VILLAGE_PROFILE.elevationMeters}
                </dd>
              </div>
            </dl>

            <Link
              href="/profil"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
            >
              Profil Lengkap Desa
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Pilih dusun di Desa Lapa Laok"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {DUSUN_LIST.map((dusun) => {
                const selected = dusun.id === current.id;
                return (
                  <button
                    key={dusun.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(dusun.id)}
                    className={cn(
                      "min-h-[44px] rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                      selected
                        ? "border-[#132A3A] bg-[#132A3A] text-[#F5F1E8]"
                        : "border-[#132A3A]/15 bg-[#F5F1E8] text-[#132A3A] hover:border-[#A84520]"
                    )}
                  >
                    {dusun.name.replace("Dusun ", "")}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-4 overflow-hidden rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-5 sm:p-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#132A3A]">
                      {current.name}
                    </h3>
                    <span className="font-mono text-xs text-[#A84520]">
                      {current.character}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3E5260] sm:text-base">
                    {current.focus}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
