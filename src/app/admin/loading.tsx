export default function AdminLoading() {
  return (
    <div role="status" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="h-8 w-56 animate-pulse rounded bg-[#ECE6D9]" />
      <div className="mt-6 h-64 animate-pulse rounded-xl bg-[#ECE6D9]" />
      <span className="sr-only">Memuat studio admin...</span>
    </div>
  );
}
