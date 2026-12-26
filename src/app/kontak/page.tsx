import { CONTACT_DIRECTORY, VILLAGE_PROFILE } from "@/data/village";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ContactForm } from "@/components/sections/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kontak & Email Berkepentingan Desa Lapa Laok",
  description:
    "Direktori email berkepentingan Desa Lapa Laok (Pemerintah Desa, Pokdarwis Pantai Totaleh, Koordinator UMKM, Redaksi) serta formulir pesan langsung.",
  path: "/kontak",
});

export default function KontakPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
            Korespondensi &amp; Layanan
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
            Email Berkepentingan &amp; Kontak Desa
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3E5260]">
            Pilih alamat email di bawah sesuai kebutuhan Anda, atau kirimkan
            pesan melalui formulir. Jam layanan Balai Desa:{" "}
            {VILLAGE_PROFILE.serviceHours.days},{" "}
            {VILLAGE_PROFILE.serviceHours.hours}.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {CONTACT_DIRECTORY.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#A84520]">{c.unit}</p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#132A3A]">
                    {c.role}
                  </h2>
                  <p className="mt-1 text-sm text-[#3E5260]">
                    {c.responseScope}
                  </p>
                  <a
                    href={`mailto:${c.email}`}
                    className="mt-2 inline-block font-mono text-xs font-medium text-[#132A3A] underline decoration-[#132A3A]/30 underline-offset-4 hover:text-[#A84520]"
                  >
                    {c.email}
                  </a>
                </div>
                <CopyEmailButton email={c.email} className="shrink-0" />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
