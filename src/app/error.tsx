"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowClockwise } from "@phosphor-icons/react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Terjadi galat halaman:", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-sm font-medium text-[#A84520]">
        GANGGUAN PEMUATAN HALAMAN
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#132A3A] sm:text-5xl">
        Sebagian data gagal dimuat saat ini.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
        Terjadi kendala teknis sementara saat menyiapkan tampilan halaman. Anda
        dapat mencoba memuat ulang bagian ini atau kembali ke beranda.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
        >
          <ArrowClockwise size={18} aria-hidden="true" />
          <span>Coba Muat Ulang</span>
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}
