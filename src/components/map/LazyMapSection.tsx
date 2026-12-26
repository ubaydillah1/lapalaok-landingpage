"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const DynamicMap = dynamic(
  () => import("./LapaLaokMap").then((mod) => mod.LapaLaokMap),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex h-[420px] items-center justify-center rounded-xl border border-[#132A3A]/15 bg-[#ECE6D9] text-sm text-[#3E5260]"
      >
        Menyiapkan peta interaktif Desa Lapa Laok...
      </div>
    ),
  }
);

export function LazyMapSection({ compact = true }: { compact?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!compact);

  useEffect(() => {
    if (visible || !hostRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={hostRef}>
      {visible ? (
        <DynamicMap compact={compact} />
      ) : (
        <div className="flex h-[420px] items-center justify-center rounded-xl border border-[#132A3A]/15 bg-[#ECE6D9] text-sm text-[#3E5260]">
          Peta akan dimuat otomatis saat bagian ini terlihat.
        </div>
      )}
    </div>
  );
}
