export default function BlogLoading() {
  return (
    <div
      role="status"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8"
    >
      <div className="h-8 w-64 animate-pulse rounded bg-[#ECE6D9]" />
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-72 animate-pulse rounded-xl bg-[#ECE6D9]" />
        ))}
      </div>
      <span className="sr-only">Memuat artikel blog Desa Lapa Laok...</span>
    </div>
  );
}
