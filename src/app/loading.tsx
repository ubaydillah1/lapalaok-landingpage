export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8"
    >
      <div className="h-4 w-40 animate-pulse rounded bg-[#ECE6D9]" />
      <div className="mt-4 h-10 w-3/4 max-w-xl animate-pulse rounded bg-[#ECE6D9]" />
      <div className="mt-3 h-5 w-1/2 max-w-md animate-pulse rounded bg-[#ECE6D9]" />
      <span className="sr-only">Sedang memuat halaman Desa Lapa Laok...</span>
    </div>
  );
}
