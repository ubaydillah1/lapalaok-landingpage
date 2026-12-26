import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { AuthSession } from "@/types";

const DEMO_SESSION_KEY = "lapalaok_admin_demo_session_v1";

export const DEMO_ADMIN_CREDENTIALS = {
  email: "admin@lapalaok-desa.example",
  password: "LapaLaok2026!",
};

export function isSupabaseAuthActive(): boolean {
  return (
    process.env.NEXT_PUBLIC_BLOG_SOURCE === "supabase" &&
    isSupabaseConfigured()
  );
}

export async function getAdminSession(): Promise<AuthSession | null> {
  if (isSupabaseAuthActive()) {
    const supabase = getSupabaseBrowserClient();
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) return null;
    return {
      email: user.email ?? "admin@lapalaok.id",
      name: (user.user_metadata?.name as string) || "Admin Desa Lapa Laok",
      role: "admin",
      provider: "supabase",
    };
  }

  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export async function signInAdmin(
  email: string,
  password: string
): Promise<{ session?: AuthSession; error?: string }> {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !password) {
    return { error: "Email dan kata sandi wajib diisi." };
  }

  if (isSupabaseAuthActive()) {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });
    if (error || !data.user) {
      return { error: error?.message || "Email atau kata sandi tidak cocok." };
    }
    return {
      session: {
        email: data.user.email ?? trimmedEmail,
        name: (data.user.user_metadata?.name as string) || "Admin Desa Lapa Laok",
        role: "admin",
        provider: "supabase",
      },
    };
  }

  if (
    trimmedEmail.toLowerCase() === DEMO_ADMIN_CREDENTIALS.email &&
    password === DEMO_ADMIN_CREDENTIALS.password
  ) {
    const session: AuthSession = {
      email: DEMO_ADMIN_CREDENTIALS.email,
      name: "Admin Desa Lapa Laok [MODE DEMO FE]",
      role: "admin",
      provider: "demo",
    };
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return { session };
  }

  return {
    error:
      "Email atau kata sandi demo tidak sesuai. Gunakan tombol 'Isi Kredensial Demo' atau periksa kembali isian Anda.",
  };
}

export async function signOutAdmin(): Promise<void> {
  if (isSupabaseAuthActive()) {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    return;
  }
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  }
}
