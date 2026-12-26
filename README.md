# Portal & Landing Page Desa Lapa Laok

Website resmi informasi wilayah, potensi wisata **Pantai Totaleh**, direktori **UMKM**, peta interaktif, dan publikasi kabar **Desa Lapa Laok**, Kecamatan Dungkek, Kabupaten Sumenep, Jawa Timur.

Dibangun dengan **Next.js App Router**, **TypeScript**, dan **Tailwind CSS v4**, siap terhubung ke **Supabase** (Postgres + Auth + RLS) serta deploy di **Vercel**.

---

## Fitur Utama

- **Beranda Editorial (`/`):** Hero pesisir dengan parallax halus, ringkasan 4 dusun interaktif (*Bujaan, Todingding, Buraja, Buddi*), sorotan potensi desa, katalog UMKM, pratinjau peta, artikel terbaru, dan direktori email berkepentingan.
- **Profil Desa (`/profil`):** Data geografis, batas wilayah (Laut Jawa, Selat Madura, Desa Lapa Daya, Desa Dungkek), demografi estimasi, jam layanan Balai Desa, dan pembagian 4 dusun.
- **Potensi Desa (`/potensi`):** Wisata bahari Pantai Totaleh (panorama Pulau Sapudi, Poteran, dan Gili Iyang), sentra kelapa & siwalan, cabai jamu, perikanan ikan teri, serta warisan kuliner *Jalabiya* & *Lopes Palotan*, lengkap dengan galeri lightbox.
- **Direktori UMKM (`/umkm` & `/umkm/[slug]`):** Pencarian dan filter kategori (*Kuliner, Olahan Laut, Hasil Bumi, Kerajinan*), rincian produk, kisaran harga, dan tautan pemesanan langsung ke WhatsApp.
- **Peta Interaktif (`/peta`):** Peta vektor **MapLibre GL** berpusat di koordinat `6°58'24"S 114°06'30"E` dengan pin lokasi, `flyTo` animasi, dan tombol rute Google Maps.
- **Blog & Kabar Desa (`/blog` & `/blog/[slug]`):** Pencarian, filter kategori, reading progress bar, serta renderer Markdown yang aman.
- **Studio Admin Blog (`/admin/login`, `/admin`, `/admin/blog/baru`, `/admin/blog/[id]/edit`):** Login admin, kelola status artikel (*Terbit / Draf*), editor Markdown dengan pratinjau langsung, dan dialog konfirmasi hapus.
- **Kontak & Email Berkepentingan (`/kontak`):** Direktori email per unit tugas dengan tombol salin sekali klik dan formulir pesan tervalidasi.
- **Penanganan 404 & Error:** Halaman `not-found.tsx` global & scoped (`/blog/[slug]`, `/umkm/[slug]`) serta `error.tsx` dan `global-error.tsx`.
- **SEO Teknis:** Metadata dinamis per halaman, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `manifest.ts`, `icon.tsx`, dan JSON-LD (`WebSite`, `Place`, `TouristAttraction`, `LocalBusiness`, `Article`, `FAQPage`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tipografi:** `Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono` (`next/font/google`)
- **Animasi & Scroll:** `lenis`, `gsap` (`ScrollTrigger`), `motion` (`motion/react`), dan custom cursor GPU-only
- **Peta:** `maplibre-gl` (lazy-loaded)
- **Komponen Aksesibel & Ikon:** `@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `@phosphor-icons/react`
- **Backend Blog & Auth:** `@supabase/supabase-js` + `@supabase/ssr` (dengan fallback mode demo lokal jika env belum diisi)

---

## Menjalankan Secara Lokal

1. **Instal dependensi:**
   ```bash
   pnpm install
   ```

2. **Siapkan environment variables:**
   Salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Isi variabel berikut di `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_BLOG_SOURCE=supabase
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable-atau-anon-key>
   ```
   *(Jika ingin mencoba mode demo tanpa Supabase, set `NEXT_PUBLIC_BLOG_SOURCE=local`.)*

3. **Jalankan server development:**
   ```bash
   pnpm dev
   ```
   Buka `http://localhost:3000`.

4. **Pemeriksaan kualitas & build:**
   ```bash
   pnpm lint
   pnpm build
   ```

---

## Setup Supabase (Blog & Admin Auth)

1. Jalankan skema SQL pada [supabase/schema.sql](supabase/schema.sql) di SQL Editor Supabase untuk membuat tabel `public.categories` dan `public.posts` beserta kebijakan Row Level Security (RLS).
2. Buat akun admin melalui **Authentication -> Users -> Add user** di dashboard Supabase untuk login di `/admin/login`.

---

## Deploy ke Vercel

1. Hubungkan repository ini ke project baru di Vercel.
2. Tambahkan seluruh variabel dari `.env.local` ke **Settings -> Environment Variables** di Vercel (ganti `NEXT_PUBLIC_SITE_URL` dengan domain produksi Anda).
3. Deploy dari branch `main`.
