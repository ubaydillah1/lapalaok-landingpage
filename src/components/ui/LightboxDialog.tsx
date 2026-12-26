"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { X } from "@phosphor-icons/react";

export function LightboxDialog({
  open,
  onOpenChange,
  image,
  alt,
  caption,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  image: string;
  alt: string;
  caption: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#132A3A]/85" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(94vw,56rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#F5F1E8] p-4 text-[#132A3A] shadow-2xl sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <Dialog.Title className="font-display text-lg font-medium text-[#132A3A]">
              Galeri Visual Desa Lapa Laok
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup pratinjau gambar"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#132A3A]/20 text-[#132A3A] transition-colors hover:border-[#A84520] hover:text-[#A84520]"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#ECE6D9]">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 768px) 94vw, 880px"
              className="object-cover"
            />
          </div>
          <Dialog.Description className="mt-3 text-sm text-[#3E5260]">
            {caption}
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
