import { UmkmDirectory } from "@/components/umkm/UmkmDirectory";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Direktori UMKM Desa Lapa Laok",
  description:
    "Katalog UMKM rumahan Desa Lapa Laok, Kecamatan Dungkek, Sumenep: kue Jalabiya, Lopes Palotan, olahan ikan teri, gula siwalan, dan anyaman daun lontar.",
  path: "/umkm",
});

export default function UmkmPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
            Ekonomi Kerakyatan
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
            Direktori UMKM Lapa Laok
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
            Etalase produk warga dari Dusun Bujaan, Todingding, Buraja, dan
            Buddi. Entri bertanda <code className="font-mono">[CONTOH UMKM]</code>{" "}
            adalah data contoh awal yang siap diganti kontak pelaku usaha asli.
          </p>
        </div>

        <UmkmDirectory />
      </div>
    </div>
  );
}
