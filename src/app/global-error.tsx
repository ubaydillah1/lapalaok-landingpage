"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#F5F1E8] px-6 text-center text-[#132A3A]">
        <p className="font-mono text-xs font-medium text-[#A84520]">
          PEMULIHAN SISTEM
        </p>
        <h1 className="mt-3 text-3xl font-semibold">
          Terjadi gangguan tak terduga pada aplikasi.
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#3E5260]">
          Silakan muat ulang halaman untuk memulihkan sesi tampilan.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 min-h-[44px] rounded-full bg-[#A84520] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          Muat Ulang Situs
        </button>
      </body>
    </html>
  );
}
