import { LazyMapSection } from "@/components/map/LazyMapSection";
import { VILLAGE_PROFILE } from "@/data/village";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Peta Interaktif Desa Lapa Laok",
  description:
    "Peta interaktif Desa Lapa Laok, Kec. Dungkek, Sumenep: lokasi Balai Desa, Pantai Totaleh, 4 dusun, serta rute menuju Pelabuhan Dungkek dan Kota Sumenep.",
  path: "/peta",
});

export default function PetaPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
            Navigasi Geografis · {VILLAGE_PROFILE.coordinates.dms}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
            Peta Wilayah Desa Lapa Laok
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
            Pilih titik lokasi di sebelah kiri atau klik penanda di peta untuk
            melihat detail wilayah serta membuka rute arah di Google Maps.
          </p>
        </div>

        <div className="mt-10">
          <LazyMapSection compact={false} />
        </div>
      </div>
    </div>
  );
}
