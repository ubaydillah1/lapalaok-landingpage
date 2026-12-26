import Image from "next/image";
import Link from "next/link";
import { Compass, MapPin } from "@phosphor-icons/react/dist/ssr";
import { VILLAGE_PROFILE } from "@/data/village";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticWrap } from "@/components/motion/MagneticButton";
import { HeroParallaxFrame } from "@/components/motion/HeroParallaxFrame";

export function HeroSection() {
  return (
    <section className="border-b border-[#132A3A]/12 bg-[#F5F1E8] pb-12 pt-8 sm:pb-16 sm:pt-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#3E5260] tabular-nums">
              {VILLAGE_PROFILE.district} · {VILLAGE_PROFILE.regency} ·{" "}
              {VILLAGE_PROFILE.coordinates.dms}
            </p>
            <SplitHeading
              as="h1"
              lines={[
                "Pesisir Timur Madura,",
                "Tempat Kelapa & Laut",
                "Menjaga Kehidupan.",
              ]}
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#132A3A]"
            />
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-base leading-relaxed text-[#3E5260]">
              Pantai Totaleh, empat dusun agraris-bahari, dan kuliner warisan
              di ujung timur Sumenep.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <MagneticWrap>
                <Link
                  href="/potensi"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
                >
                  <Compass size={18} aria-hidden="true" />
                  <span>Potensi Desa</span>
                </Link>
              </MagneticWrap>
              <Link
                href="/peta"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#132A3A]/25 px-5 py-2.5 text-sm font-semibold text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
              >
                <MapPin size={18} aria-hidden="true" />
                <span>Peta Desa</span>
              </Link>
            </div>
          </div>
        </div>

        <HeroParallaxFrame>
          <Image
            src="/images/hero-totaleh.jpg"
            alt="Garis pantai berpasir cokelat dan deretan pohon kelapa di pesisir Desa Lapa Laok menghadap Selat Madura"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#132A3A]/85 via-[#132A3A]/30 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-4 text-[#F5F1E8] sm:px-6 sm:py-5">
            <p className="text-xs text-[#F5F1E8]/95 sm:text-sm">
              Pantai Totaleh · Ilustrasi sementara
            </p>
            <span className="font-mono text-xs text-[#F5F1E8]/90 tabular-nums">
              5 - 40 mdpl · {VILLAGE_PROFILE.postalCode}
            </span>
          </div>
        </HeroParallaxFrame>
      </div>
    </section>
  );
}
