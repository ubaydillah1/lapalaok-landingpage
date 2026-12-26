"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SignOut } from "@phosphor-icons/react";
import { getAdminSession, signOutAdmin } from "@/lib/auth";
import type { AuthSession } from "@/types";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";
  const [session, setSession] = useState<AuthSession | null>(null);
  const [checking, setChecking] = useState(!isLoginPage);

  useEffect(() => {
    let active = true;
    const check = async () => {
      const current = await getAdminSession();
      if (!active) return;
      setSession(current);
      setChecking(false);
      if (!current && !isLoginPage) {
        router.replace("/admin/login");
      }
    };
    check();
    return () => {
      active = false;
    };
  }, [isLoginPage, pathname, router]);

  const handleSignOut = async () => {
    await signOutAdmin();
    setSession(null);
    router.replace("/admin/login");
  };

  if (isLoginPage) {
    return <div className="min-h-screen bg-[#F5F1E8]">{children}</div>;
  }

  if (checking) {
    return (
      <div
        role="status"
        className="flex min-h-screen items-center justify-center bg-[#F5F1E8] px-5 text-sm text-[#3E5260]"
      >
        Memeriksa sesi admin Desa Lapa Laok...
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#132A3A]">
      <header className="border-b border-[#132A3A]/15 bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="font-display text-xl font-semibold text-[#132A3A]"
            >
              Studio Blog Lapa Laok
            </Link>
            <span className="rounded-full border border-[#132A3A]/15 bg-[#ECE6D9] px-3 py-0.5 font-mono text-[11px] text-[#132A3A]">
              {session.provider === "supabase"
                ? "Supabase Terhubung"
                : "Mode Demo FE"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/20 px-4 py-2 text-xs font-semibold text-[#132A3A] hover:border-[#A84520] hover:text-[#A84520]"
            >
              Lihat Blog Publik
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#132A3A] px-4 py-2 text-xs font-semibold text-[#F5F1E8] hover:bg-[#A84520]"
            >
              <SignOut size={16} aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </div>
    </div>
  );
}
