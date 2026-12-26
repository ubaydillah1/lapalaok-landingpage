"use client";

import { useState } from "react";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { CONTACT_DIRECTORY } from "@/data/village";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [unitId, setUnitId] = useState(CONTACT_DIRECTORY[0].id);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedInfo(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Mohon lengkapi nama, alamat email Anda, dan isi pesan.");
      return;
    }

    const target =
      CONTACT_DIRECTORY.find((c) => c.id === unitId) ?? CONTACT_DIRECTORY[0];
    const subject = encodeURIComponent(
      `[Website Lapa Laok] Pesan dari ${name.trim()} untuk ${target.role}`
    );
    const body = encodeURIComponent(
      `Nama: ${name.trim()}\nEmail Pengirim: ${email.trim()}\n\nPesan:\n${message.trim()}`
    );

    window.location.href = `mailto:${target.email}?subject=${subject}&body=${body}`;
    setSubmittedInfo(
      `Draf email ke ${target.role} (${target.email}) telah disiapkan di aplikasi email Anda.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#132A3A]/15 bg-[#FFFFFF] p-6 sm:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-[#132A3A]">
        Kirim Pesan ke Pengelola Desa
      </h2>
      <p className="mt-2 text-sm text-[#3E5260]">
        Formulir ini menyiapkan draf email langsung ke unit berkepentingan yang
        Anda pilih.
      </p>

      {error ? (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-[#A84520]/40 bg-[#A84520]/10 p-3.5 text-sm font-medium text-[#A84520]"
        >
          {error}
        </div>
      ) : null}

      {submittedInfo ? (
        <div
          role="status"
          className="mt-5 rounded-lg border border-[#264B3A]/40 bg-[#264B3A]/10 p-3.5 text-sm font-medium text-[#264B3A]"
        >
          {submittedInfo}
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#132A3A]"
          >
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A] placeholder:text-[#3E5260]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#132A3A]"
          >
            Alamat Email Anda
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A] placeholder:text-[#3E5260]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-unit"
            className="block text-sm font-semibold text-[#132A3A]"
          >
            Tujuan Unit Berkepentingan
          </label>
          <select
            id="contact-unit"
            value={unitId}
            onChange={(e) => setUnitId(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 px-3.5 text-base text-[#132A3A]"
          >
            {CONTACT_DIRECTORY.map((c) => (
              <option key={c.id} value={c.id}>
                {c.role} ({c.unit})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#132A3A]"
          >
            Isi Pesan atau Keperluan
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan keperluan surat, rencana kunjungan wisata, atau pertanyaan UMKM..."
            className="mt-1.5 w-full rounded-lg border border-[#132A3A]/20 bg-[#F5F1E8]/50 p-3.5 text-base text-[#132A3A] placeholder:text-[#3E5260]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#A84520] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#8E3818]"
      >
        <PaperPlaneTilt size={18} aria-hidden="true" />
        <span>Siapkan Email ke Unit Tujuan</span>
      </button>
    </form>
  );
}
