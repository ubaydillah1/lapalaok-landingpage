"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeSlash, LockKey } from "@phosphor-icons/react";
import {
  DEMO_ADMIN_CREDENTIALS,
  getAdminSession,
  isSupabaseAuthActive,
  signInAdmin,
} from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabaseActive = isSupabaseAuthActive();

  useEffect(() => {
    getAdminSession().then((session) => {
      if (session) router.replace("/admin");
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await signInAdmin(email, password);
      if (res.error) {
        setError(res.error);
      } else {
        router.replace("/admin");
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setError(null);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#A84520]">PANEL ADMIN DESA</p>
          <span className="rounded-full bg-[#ECE6D9] px-2.5 py-0.5 font-mono text-[11px] text-[#132A3A]">
            {supabaseActive ? "Supabase Auth" : "Mode Demo FE"}
          </span>
        </div>

        <h1 className="mt-2 font-display text-3xl font-semibold text-[#132A3A]">
          Masuk Studio Blog
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#3E5260]">
          Kelola, sunting, dan terbitkan artikel kabar Desa Lapa Laok.
        </p>

        {!supabaseActive ? (
          <div className="mt-5 rounded-lg border border-[#132A3A]/15 bg-[#ECE6D9]/70 p-4 text-xs leading-relaxed text-[#132A3A]">
            <p className="font-semibold">Akses Demo FE-Only:</p>
            <p className="mt-1 font-mono">
              Email: {DEMO_ADMIN_CREDENTIALS.email}
              <br />
              Sandi: {DEMO_ADMIN_CREDENTIALS.password}
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-3 inline-flex min-h-[36px] items-center rounded-full border border-[#132A3A]/25 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#132A3A] hover:border-[#A84520] hover:text-[#A84520]"
            >
              Isi Kredensial Demo
            </button>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-[#A84520]/40 bg-[#A84520]/10 p-3.5 text-sm font-medium text-[#A84520]"
          >
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lapalaok-desa.example"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A] placeholder:text-[#3E5260]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#132A3A]"
            >
              Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 pl-3.5 pr-12 text-base text-[#132A3A] placeholder:text-[#3E5260]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                }
                className="absolute right-1 top-1/2 flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-md text-[#3E5260] hover:text-[#132A3A]"
              >
                {showPassword ? (
                  <EyeSlash size={18} aria-hidden="true" />
                ) : (
                  <Eye size={18} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A84520] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818] disabled:opacity-60"
          >
            <LockKey size={18} aria-hidden="true" />
            <span>{loading ? "Memverifikasi..." : "Masuk ke Studio Blog"}</span>
          </button>
        </form>

        <div className="mt-6 border-t border-[#132A3A]/12 pt-4 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-[#3E5260] underline underline-offset-4 hover:text-[#132A3A]"
          >
            Kembali ke Beranda Desa
          </Link>
        </div>
      </div>
    </div>
  );
}
