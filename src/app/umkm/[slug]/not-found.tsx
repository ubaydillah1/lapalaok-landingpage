import Link from "next/link";

export default function UmkmNotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-xs text-[#A84520]">UMKM TIDAK DITEMUKAN</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[#132A3A] sm:text-4xl">
        Profil UMKM yang Anda cari belum tersedia.
      </h1>
      <p className="mt-3 text-base text-[#3E5260]">
        Silakan telusuri daftar pelaku UMKM Desa Lapa Laok lainnya di halaman
        direktori.
      </p>
      <div className="mt-6">
        <Link
          href="/umkm"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          Kembali ke Direktori UMKM
        </Link>
      </div>
    </section>
  );
}
