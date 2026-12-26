"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, MapPin } from "@phosphor-icons/react";
import { VILLAGE_PROFILE } from "@/data/village";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#132A3A]/15 bg-[#132A3A] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F1E8]/15 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <p className="font-mono text-xs text-[#E8835C] tabular-nums">
              {VILLAGE_PROFILE.coordinates.dms} · KODE POS{" "}
              {VILLAGE_PROFILE.postalCode}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Desa Lapa Laok
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#C9D3D9]">
              Ujung timur Pulau Madura di Kecamatan Dungkek, Kabupaten Sumenep.
              Perpaduan pantai berpasir cokelat Pantai Totaleh, sentra kelapa dan
              siwalan, nelayan ikan teri, serta jajanan warisan kawasan Lapa.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/peta"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Buka Peta Desa</span>
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas halaman"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F5F1E8]/25 px-4 py-2.5 text-sm font-medium text-[#F5F1E8] transition-colors hover:border-[#E8835C] hover:text-[#E8835C]"
            >
              <ArrowUp size={16} aria-hidden="true" />
              <span>Ke Atas</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C9D3D9]">
              Jelajahi Desa
            </h2>
            <ul className="mt-3 flex flex-col gap-1 text-sm text-[#F5F1E8]">
              <li>
                <Link
                  href="/profil"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Profil &amp; 4 Dusun
                </Link>
              </li>
              <li>
                <Link
                  href="/potensi"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Potensi &amp; Wisata
                </Link>
              </li>
              <li>
                <Link
                  href="/umkm"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Direktori UMKM
                </Link>
              </li>
              <li>
                <Link
                  href="/peta"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Peta Interaktif
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#C9D3D9]">
              Publikasi &amp; Kontak
            </h2>
            <ul className="mt-3 flex flex-col gap-1 text-sm text-[#F5F1E8]">
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Artikel &amp; Kabar Desa
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Email Berkepentingan
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#E8835C]"
                >
                  Login Admin Blog
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#F5F1E8]/15 bg-[#F5F1E8]/5 p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#E8835C]">
              Layanan Balai Desa
            </h2>
            <p className="mt-3 text-sm font-medium text-[#F5F1E8]">
              {VILLAGE_PROFILE.serviceHours.days}
              <br />
              {VILLAGE_PROFILE.serviceHours.hours}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#C9D3D9]">
              Kode Kemendagri: {VILLAGE_PROFILE.kemendagriCode}
              <br />
              {VILLAGE_PROFILE.distanceFromSumenepKm}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#F5F1E8]/15 pt-6 text-xs leading-relaxed text-[#C9D3D9] sm:flex-row sm:items-center">
          <p>
            Portal Informasi Desa Lapa Laok, Kecamatan Dungkek, Kabupaten
            Sumenep.
          </p>
          <p>
            Sebagian data UMKM, foto ilustrasi, dan email kontak menggunakan
            placeholder awal untuk dilengkapi pengelola desa.
          </p>
        </div>
      </div>
    </footer>
  );
}
