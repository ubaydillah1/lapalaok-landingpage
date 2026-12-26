import Image from "next/image";
import Link from "next/link";
import { POTENTIALS_LIST } from "@/data/village";
import { Reveal } from "@/components/motion/Reveal";

export function PotentialShowcase() {
  const featured = POTENTIALS_LIST[0];
  const others = POTENTIALS_LIST.slice(1);

  return (
    <section className="border-b border-[#132A3A]/12 bg-[#F5F1E8] py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Potensi Desa
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Pantai Totaleh, kelapa, ikan teri &amp; kuliner Lapa.
            </h2>
          </div>
          <Link
            href="/potensi"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
          >
            Semua Potensi
          </Link>
        </div>

        <Reveal className="mt-8 grid items-center gap-6 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-4 sm:p-6 lg:grid-cols-12">
          <div
            data-cursor="Lihat"
            className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#ECE6D9] lg:col-span-7"
          >
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#A84520]">
              {featured.sector}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#132A3A] sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3E5260] sm:text-base">
              Pasir cokelat teduh di bawah rimbun kelapa dengan panorama
              langsung ke Pulau Sapudi, Poteran, dan Gili Iyang.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#ECE6D9] px-3 py-1 text-xs font-medium text-[#132A3A]">
                Pasir Cokelat
              </span>
              <span className="rounded-full bg-[#ECE6D9] px-3 py-1 text-xs font-medium text-[#132A3A]">
                Panorama 3 Pulau
              </span>
              <span className="rounded-full bg-[#ECE6D9] px-3 py-1 text-xs font-medium text-[#132A3A]">
                ±30 km dari Sumenep
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {others.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className="group rounded-xl border border-[#132A3A]/12 bg-[#ECE6D9]/55 p-4 transition-colors hover:bg-[#FFFFFF]"
            >
              <div
                data-cursor="Lihat"
                className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#ECE6D9]"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3.5 font-mono text-xs text-[#A84520]">
                {item.sector}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#132A3A]">
                {item.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#3E5260]">
                {item.summary}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
