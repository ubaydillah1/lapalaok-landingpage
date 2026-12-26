import Link from "next/link";
import { PotentialsGalleryClient } from "@/components/sections/PotentialsGalleryClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Potensi Desa & Wisata Pantai Totaleh",
  description:
    "Potensi wisata bahari Pantai Totaleh, sentra kelapa dan siwalan, cabai jamu, perikanan ikan teri, serta warisan kuliner Jalabiya di Desa Lapa Laok.",
  path: "/potensi",
});

export default function PotensiPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Potensi Unggulan Desa
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
              Pariwisata Bahari, Agraria, Laut &amp; Kuliner Warisan
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
              Seluruh potensi di bawah merangkum sumber daya alam dan ekonomi
              masyarakat Desa Lapa Laok di Kecamatan Dungkek, Kabupaten Sumenep.
            </p>
          </div>
          <Link
            href="/peta"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
          >
            Lihat Lokasi di Peta
          </Link>
        </div>

        <PotentialsGalleryClient />

        <div className="mt-14 rounded-xl border border-[#132A3A]/15 bg-[#132A3A] p-6 text-[#F5F1E8] sm:p-8">
          <h2 className="font-display text-2xl font-semibold">
            Panduan Akses Kunjungan dari Kota Sumenep
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#C9D3D9]">
            Dari pusat Kota Sumenep, ambil jalur ke arah timur menuju Kecamatan
            Dungkek sejauh kurang lebih 30 kilometer (waktu tempuh darat sekitar
            45 hingga 60 menit). Lokasi Pantai Totaleh juga berdekatan dengan
            simpul penyeberangan Kecamatan Dungkek menuju Pulau Gili Iyang.
          </p>
        </div>
      </div>
    </div>
  );
}
