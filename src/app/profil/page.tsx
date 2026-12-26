import { DUSUN_LIST, VILLAGE_PROFILE } from "@/data/village";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Profil Desa Lapa Laok",
  description:
    "Profil geografis, batas wilayah, demografi, pembagian 4 dusun (Bujaan, Todingding, Buraja, Buddi), dan jadwal layanan Balai Desa Lapa Laok, Kec. Dungkek, Sumenep.",
  path: "/profil",
});

export default function ProfilPage() {
  return (
    <div className="bg-[#F5F1E8] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#A84520]">
            Profil Administratif &amp; Geografis
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#132A3A] sm:text-5xl">
            {VILLAGE_PROFILE.name}, {VILLAGE_PROFILE.district}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3E5260] sm:text-lg">
            Terletak di ujung timur Pulau Madura, {VILLAGE_PROFILE.distanceFromSumenepKm}.
            Dengan bentang daratan dan pesisir di ketinggian{" "}
            {VILLAGE_PROFILE.elevationMeters}, kehidupan masyarakat desa
            bertumpu pada pertanian kelapa, palawija, perikanan pesisir, serta
            kuliner tradisional.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[#132A3A]">
              Identitas &amp; Batas Wilayah
            </h2>
            <dl className="mt-6 divide-y divide-[#132A3A]/12 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Kode Kemendagri</dt>
                <dd className="font-mono text-[#132A3A]">
                  {VILLAGE_PROFILE.kemendagriCode}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Kode Pos</dt>
                <dd className="font-mono text-[#132A3A]">
                  {VILLAGE_PROFILE.postalCode}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Koordinat Pusat</dt>
                <dd className="font-mono text-[#132A3A]">
                  {VILLAGE_PROFILE.coordinates.dms}
                </dd>
              </div>
              {VILLAGE_PROFILE.boundaries.map((b) => (
                <div key={b.direction} className="flex justify-between gap-4 py-3">
                  <dt className="text-[#3E5260]">Batas {b.direction}</dt>
                  <dd className="font-medium text-[#132A3A]">{b.border}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-[#132A3A]/15 bg-[#ECE6D9]/70 p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[#132A3A]">
              Demografi &amp; Layanan Publik
            </h2>
            <dl className="mt-6 divide-y divide-[#132A3A]/12 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Total Penduduk</dt>
                <dd className="font-semibold text-[#132A3A] tabular-nums">
                  {VILLAGE_PROFILE.estimatedPopulation.total}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Laki-laki / Perempuan</dt>
                <dd className="text-[#132A3A] tabular-nums">
                  {VILLAGE_PROFILE.estimatedPopulation.male} /{" "}
                  {VILLAGE_PROFILE.estimatedPopulation.female}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#3E5260]">Jam Layanan Balai Desa</dt>
                <dd className="text-right text-[#132A3A]">
                  {VILLAGE_PROFILE.serviceHours.days}, {VILLAGE_PROFILE.serviceHours.hours}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[#3E5260]">
              {VILLAGE_PROFILE.estimatedPopulation.note}
            </p>

            <h3 className="mt-8 font-display text-xl font-semibold text-[#132A3A]">
              Struktur Pengelola &amp; Perangkat Desa
            </h3>
            <ul className="mt-3 space-y-3">
              {VILLAGE_PROFILE.officialsPlaceholder.map((off) => (
                <li
                  key={off.role}
                  className="rounded-lg border border-[#132A3A]/12 bg-[#FFFFFF] p-4"
                >
                  <p className="text-xs font-mono text-[#A84520]">{off.role}</p>
                  <p className="mt-1 font-semibold text-[#132A3A]">{off.name}</p>
                  <p className="mt-0.5 text-xs text-[#3E5260]">{off.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-[#132A3A]">
            Pembagian Empat Dusun
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {DUSUN_LIST.map((dusun) => (
              <div
                key={dusun.id}
                className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#132A3A]">
                    {dusun.name}
                  </h3>
                  <span className="font-mono text-xs text-[#A84520]">
                    {dusun.character}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3E5260]">
                  {dusun.description}
                </p>
                <p className="mt-4 border-t border-[#132A3A]/10 pt-3 text-xs text-[#132A3A]">
                  <strong>Fokus:</strong> {dusun.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
