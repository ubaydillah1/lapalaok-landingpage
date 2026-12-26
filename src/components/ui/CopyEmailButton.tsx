"use client";

import { useState } from "react";
import { Check, CopySimple } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export function CopyEmailButton({
  email,
  className = "",
  variant = "light",
}: {
  email: string;
  className?: string;
  variant?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Salin alamat email ${email}`}
      className={cn(
        "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
        variant === "dark"
          ? "border border-[#F5F1E8]/25 bg-[#F5F1E8]/10 text-[#F5F1E8] hover:bg-[#F5F1E8]/20"
          : "border border-[#132A3A]/20 bg-[#FFFFFF] text-[#132A3A] hover:border-[#A84520] hover:text-[#A84520]",
        className
      )}
    >
      {copied ? (
        <>
          <Check size={16} aria-hidden="true" className="text-[#264B3A]" />
          <span>Tersalin</span>
        </>
      ) : (
        <>
          <CopySimple size={16} aria-hidden="true" />
          <span>Salin Email</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `Alamat ${email} berhasil disalin` : ""}
      </span>
    </button>
  );
}
