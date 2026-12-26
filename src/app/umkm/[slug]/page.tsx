import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { UMKM_LIST } from "@/data/village";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return UMKM_LIST.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = UMKM_LIST.find((u) => u.slug === slug);
  if (!item) {
    return buildMetadata({
      title: "UMKM Tidak Ditemukan",
      description: "Data UMKM tidak ditemukan di direktori Desa Lapa Laok.",
      path: `/umkm/${slug}`,
    });
  }
  return buildMetadata({
    title: item.name,
    description: item.shortDesc,
    path: `/umkm/${item.slug}`,
    image: item.image,
  });
}

export default async function UmkmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = UMKM_LIST.find((u) => u.slug === slug);
  if (!item) notFound();

  const waMessage = encodeURIComponent(
    `Halo, saya tertarik memesan produk dari ${item.name} (Website Desa Lapa Laok).`
  );
  const waUrl = `https://wa.me/${item.whatsappNumber}?text=${waMessage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: item.name,
    description: item.shortDesc,
    areaServed: "Desa Lapa Laok, Kecamatan Dungkek, Kabupaten Sumenep",
  };

  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/umkm"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#132A3A] hover:text-[#A84520]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Kembali ke Direktori UMKM</span>
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#132A3A]/15 bg-[#ECE6D9] lg:col-span-6">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#A84520]">
              {item.category} · {item.dusun}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#132A3A] sm:text-4xl">
              {item.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
              {item.story}
            </p>

            <div className="mt-6 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#3E5260]">
                Daftar Produk &amp; Kisaran Harga
              </h2>
              <ul className="mt-3 divide-y divide-[#132A3A]/10">
                {item.products.map((prod) => (
                  <li
                    key={prod.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-medium text-[#132A3A]">
                      {prod.name}
                    </span>
                    <span className="font-mono text-[#A84520] tabular-nums">
                      {prod.priceRange} / {prod.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A84520] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
            >
              <span>Hubungi Pelaku UMKM via WhatsApp</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
