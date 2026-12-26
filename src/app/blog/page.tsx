import Link from "next/link";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog & Kabar Desa Lapa Laok",
  description:
    "Kumpulan artikel wisata Pantai Totaleh, kuliner Jalabiya dan Lopes Palotan, pertanian kelapa, serta kabar terbaru dari Desa Lapa Laok, Dungkek, Sumenep.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Publikasi Desa
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
              Artikel &amp; Kabar Lapa Laok
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
              Catatan lapangan mengenai wisata pesisir, kuliner tradisional,
              ekonomi warga, dan informasi publik desa.
            </p>
          </div>
          <Link
            href="/admin"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
          >
            Tulis / Kelola di Admin
          </Link>
        </div>

        <BlogExplorer />
      </div>
    </div>
  );
}
