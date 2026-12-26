import Link from "next/link";
import { Compass } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-sm font-medium text-[#A84520]">
        GALAT 404 · RUTE TIDAK DITEMUKAN
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#132A3A] sm:text-6xl">
        Halaman ini belum tercatat di peta Lapa Laok.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5260]">
        Tautan yang Anda buka mungkin sudah dipindahkan, salah ketik, atau
        artikel terkait masih berstatus draf. Silakan lanjutkan lewat tujuan
        utama berikut.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
        >
          <Compass size={18} aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
        <Link
          href="/peta"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
        >
          Buka Peta Desa
        </Link>
        <Link
          href="/umkm"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
        >
          Lihat UMKM
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
        >
          Baca Kabar Desa
        </Link>
      </div>
    </section>
  );
}
