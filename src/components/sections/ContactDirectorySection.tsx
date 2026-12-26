import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_DIRECTORY } from "@/data/village";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/motion/Reveal";

export function ContactDirectorySection() {
  return (
    <section className="bg-[#F5F1E8] py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
              Email Berkepentingan
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-[#132A3A] sm:text-4xl">
              Kontak resmi per bidang.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3E5260]">
              Pilih unit tujuan untuk urusan surat desa, kunjungan wisata,
              kemitraan UMKM, atau redaksi.
            </p>
            <Link
              href="/kontak"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
            >
              <EnvelopeSimple size={18} aria-hidden="true" />
              <span>Buka Formulir Kontak</span>
            </Link>
          </Reveal>

          <Reveal
            delay={0.08}
            className="divide-y divide-[#132A3A]/12 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] lg:col-span-7"
          >
            {CONTACT_DIRECTORY.map((contact) => (
              <div
                key={contact.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[#132A3A]">
                    {contact.role}
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-0.5 inline-block truncate font-mono text-xs text-[#3E5260] underline decoration-[#132A3A]/25 underline-offset-4 hover:text-[#A84520]"
                  >
                    {contact.email}
                  </a>
                </div>

                <CopyEmailButton email={contact.email} className="shrink-0" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
