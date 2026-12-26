"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function CustomCursor() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [pointerAllowed, setPointerAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fineMq = window.matchMedia("(pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setPointerAllowed(fineMq.matches && !reducedMq.matches);
    };
    sync();
    fineMq.addEventListener("change", sync);
    reducedMq.addEventListener("change", sync);
    return () => {
      fineMq.removeEventListener("change", sync);
      reducedMq.removeEventListener("change", sync);
    };
  }, []);

  const enabled = pointerAllowed && !isAdminRoute;

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    const ring = ringRef.current;
    const dot = dotRef.current;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setVisible(true);
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorZone) {
        setLabel(cursorZone.getAttribute("data-cursor") || "");
      } else {
        setLabel("");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 180ms ease" }}
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center"
        style={{
          width: hasLabel ? "68px" : pressed ? "26px" : "34px",
          height: hasLabel ? "68px" : pressed ? "26px" : "34px",
          backgroundColor: hasLabel
            ? "rgba(19, 42, 58, 0.92)"
            : "rgba(168, 69, 32, 0.08)",
          border: hasLabel
            ? "1px solid rgba(245, 241, 232, 0.35)"
            : "1px solid rgba(19, 42, 58, 0.45)",
        }}
      >
        {hasLabel ? (
          <span className="text-[11px] font-semibold tracking-wide text-[#F5F1E8] select-none">
            {label}
          </span>
        ) : null}
      </div>

      <div
        ref={dotRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-150"
        style={{
          width: "6px",
          height: "6px",
          backgroundColor: "#A84520",
          opacity: hasLabel ? 0 : 1,
        }}
      />
    </div>
  );
}
