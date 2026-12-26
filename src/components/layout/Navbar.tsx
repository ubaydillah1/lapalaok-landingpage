"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/profil", label: "Profil Desa" },
  { href: "/potensi", label: "Potensi" },
  { href: "/umkm", label: "UMKM" },
  { href: "/peta", label: "Peta" },
  { href: "/blog", label: "Blog" },
  { href: "/kontak", label: "Kontak" },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const mobileLinks = [{ href: "/", label: "Beranda" }, ...NAV_ITEMS];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled
          ? "border-b border-[#132A3A]/12 bg-[#F5F1E8]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[#F5F1E8]"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-baseline gap-2.5 text-[#132A3A]"
        >
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Lapa Laok
          </span>
          <span className="hidden font-mono text-xs text-[#3E5260] sm:inline">
            Dungkek · Sumenep
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  active
                    ? "bg-[#132A3A] text-[#F5F1E8]"
                    : "text-[#132A3A] hover:bg-[#ECE6D9] hover:text-[#A84520]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admin"
            className="ml-2 inline-flex min-h-[44px] items-center rounded-full border border-[#132A3A]/20 px-4 py-2 text-sm font-medium text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
          >
            Admin Blog
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Buka menu navigasi"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#132A3A]/20 bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#132A3A] transition-transform duration-150 active:scale-95"
              >
                <List size={18} aria-hidden="true" />
                <span>Menu</span>
              </button>
            </Dialog.Trigger>

            <AnimatePresence>
              {mobileOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 bg-[#132A3A]/60 backdrop-blur-[2px]"
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                    />
                  </Dialog.Overlay>

                  <Dialog.Content asChild forceMount>
                    <motion.div
                      className="fixed inset-y-0 right-0 z-50 flex w-[min(86vw,22rem)] flex-col justify-between bg-[#F5F1E8] p-6 text-[#132A3A] shadow-2xl outline-none"
                      initial={prefersReduced ? false : { x: "100%" }}
                      animate={{ x: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { x: "100%", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }
                      }
                      transition={{ duration: 0.36, ease: EASE_OUT }}
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-[#132A3A]/12 pb-4">
                          <Dialog.Title className="font-display text-xl font-semibold">
                            Desa Lapa Laok
                          </Dialog.Title>
                          <Dialog.Close asChild>
                            <button
                              type="button"
                              aria-label="Tutup menu navigasi"
                              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#132A3A]/20 text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520] active:scale-95"
                            >
                              <X size={20} aria-hidden="true" />
                            </button>
                          </Dialog.Close>
                        </div>
                        <Dialog.Description className="sr-only">
                          Daftar halaman utama situs Desa Lapa Laok
                        </Dialog.Description>

                        <nav
                          aria-label="Menu mobile"
                          className="mt-5 flex flex-col gap-1.5"
                        >
                          {mobileLinks.map((item, idx) => {
                            const active =
                              item.href === "/"
                                ? pathname === "/"
                                : pathname === item.href ||
                                  pathname.startsWith(`${item.href}/`);
                            return (
                              <motion.div
                                key={item.href}
                                initial={
                                  prefersReduced
                                    ? false
                                    : { opacity: 0, x: 14 }
                                }
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.28,
                                  delay: prefersReduced ? 0 : 0.08 + idx * 0.035,
                                  ease: EASE_OUT,
                                }}
                              >
                                <Link
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    "flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors",
                                    active
                                      ? "bg-[#132A3A] text-[#F5F1E8]"
                                      : "text-[#132A3A] hover:bg-[#ECE6D9]"
                                  )}
                                >
                                  {item.label}
                                </Link>
                              </motion.div>
                            );
                          })}

                          <motion.div
                            initial={
                              prefersReduced ? false : { opacity: 0, x: 14 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: prefersReduced
                                ? 0
                                : 0.08 + mobileLinks.length * 0.035,
                              ease: EASE_OUT,
                            }}
                          >
                            <Link
                              href="/admin"
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 flex min-h-[44px] items-center rounded-xl border border-[#132A3A]/20 px-3.5 py-2.5 text-base font-medium text-[#132A3A] transition-colors hover:border-[#A84520]"
                            >
                              Admin Blog
                            </Link>
                          </motion.div>
                        </nav>
                      </div>

                      <div className="border-t border-[#132A3A]/12 pt-4 text-xs text-[#3E5260]">
                        <p className="font-mono">6°58&apos;24&quot;S 114°06&apos;30&quot;E</p>
                        <p className="mt-1">
                          Kec. Dungkek, Kab. Sumenep 69474
                        </p>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
