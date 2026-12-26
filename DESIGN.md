# DESIGN.md: Desa Lapa Laok (Kec. Dungkek, Kab. Sumenep)

> Dokumen arah desain ini menjadi sumber kebenaran visual untuk seluruh halaman publik, artikel baca, dan panel admin Desa Lapa Laok. Seluruh rasio kontras telah diukur langsung memakai `contrast-check.py` (WCAG AA).

---

## 1. Design Read & Liveliness Dials

- **Halaman Publik & Editorial (`/`, `/profil`, `/potensi`, `/umkm`, `/peta`, `/kontak`, `/404`):**
  > Reading this as: Editorial coastal village landing & tourism portal for wisatawan luar Madura, calon pembeli UMKM, dan warga/perantau Desa Lapa Laok, in a warm organic editorial coastal style, dial **ENERGY 2 / RHYTHM 3 / MOTION 3**.
- **Halaman Baca Artikel (`/blog/[slug]`) & Panel Admin (`/admin/*`):**
  > Reading this as: Focused reading & content-management workspace for pembaca artikel dan pengelola blog desa, in a calm high-clarity editorial utility style, dial **ENERGY 1 / RHYTHM 2 / MOTION 1**.

### Lima Lever Identitas
1. **One focal point per screen:** Setiap viewport punya tepat satu pusat perhatian (contoh: panorama pesisir + tipografi judul di Hero, peta interaktif di section Peta, satu kartu unggulan besar Pantai Totaleh di Potensi).
2. **Hierarchical contrast:** Kontras kuat antara judul Display Serif besar (*Fraunces*), teks isi bersih (*Plus Jakarta Sans*), dan metadata geografis (*IBM Plex Mono* ukuran kecil).
3. **Whitespace as structure:** Ruang kosong yang lapang (bukan kotak bersarang) memisahkan narasi antar section dan memberi napas seperti buku fotografi pesisir.
4. **One deliberate accent:** Warna **Terracotta Gula Merah (`#A84520`)** hanya muncul pada aksi utama (CTA primer, tautan aktif, pin terpilih di peta, status penting), tidak ditebar ke seluruh elemen.
5. **Identity motif:** Garis tipis batas cakrawala pesisir (`1px solid`), penanda koordinat geografis nyata (`6°58'24"S 114°06'30"E`), serta pemisahan konten berdasarkan 4 dusun asli (Bujaan, Todingding, Buraja, Buddi).

---

## 2. Palet Warna Terukur (WCAG AA Verified, R-29)

Dibatasi pada **2 warna inti + 1 warna aksen** (ditambah warna semantik khusus status sukses/error pada form & admin):

| Peran Token | Nama & Asal Dunia Fisik | Hex | Dipakai Untuk |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` (Core 1) | Pasir Pantai Totaleh | `#F5F1E8` | Latar belakang utama halaman terang |
| `--bg-surface` (Core 1) | Pasir Hangat / Kertas | `#ECE6D9` | Permukaan panel, kartu sekunder, sidebar |
| `--bg-elevated` (Neutral) | Putih Kapur | `#FFFFFF` | Input form, panel admin, kartu fokus |
| `--ink-primary` (Core 2) | Laut Selat Madura | `#132A3A` | Teks utama, section kontras gelap, footer |
| `--ink-muted` (Core 2) | Biru Batu Pesisir | `#3E5260` | Teks sekunder, caption, metadata |
| `--ink-on-dark` (Core 1) | Pasir Terang | `#F5F1E8` | Teks utama di atas permukaan `#132A3A` |
| `--ink-on-dark-muted` | Kabut Laut | `#C9D3D9` | Teks sekunder di atas permukaan `#132A3A` |
| `--accent` (Accent) | Gula Merah Jalabiya | `#A84520` | CTA primer, state aktif, sorotan kunci |
| `--accent-on-dark` (Accent) | Senja Pesisir | `#E8835C` | Tautan/aksen di atas latar `#132A3A` |
| `--status-success` (Semantik) | Daun Kelapa | `#264B3A` | Status terbit / berhasil pada form & admin |

### Bukti Uji Kontras (`contrast-check.py`, R-25)
- `#132A3A` di atas `#F5F1E8` = **13.12:1** (PASS Normal & Large)
- `#3E5260` di atas `#F5F1E8` = **7.22:1** (PASS Normal & Large)
- `#132A3A` di atas `#ECE6D9` = **11.89:1** (PASS Normal & Large)
- `#3E5260` di atas `#ECE6D9` = **6.54:1** (PASS Normal & Large)
- `#F5F1E8` di atas `#132A3A` = **13.12:1** (PASS Normal & Large)
- `#C9D3D9` di atas `#132A3A` = **9.72:1** (PASS Normal & Large)
- `#FFFFFF` di atas `#A84520` = **5.94:1** (PASS Normal & Large)
- `#A84520` di atas `#F5F1E8` = **5.27:1** (PASS Normal & Large)
- `#E8835C` di atas `#132A3A` = **5.52:1** (PASS Normal & Large)
- `#FFFFFF` di atas `#264B3A` = **9.77:1** (PASS Normal & Large)
- `#264B3A` di atas `#F5F1E8` = **8.67:1** (PASS Normal & Large)

*(Teks di atas foto Hero atau galeri wajib memakai lapisan scrim gelap `#132A3A` bergradasi sehingga titik terterang tetap minimal 4.5:1).*

---

## 3. Tipografi & Ikonografi (R-04, R-06)

- **Display / Judul:** `Fraunces` (via `next/font/google`, optical size & soft serif). **Alasan:** memberi karakter hangat khas editorial budaya dan pesisir Nusantara, menghindari kesan kaku portal pemerintah dan menghindari font default AI.
- **Body / UI:** `Plus Jakarta Sans` (via `next/font/google`). **Alasan:** dirancang oleh desainer Indonesia (Tokotype) dengan keterbacaan prima untuk kalimat panjang Bahasa Indonesia di layar desktop maupun ponsel.
- **Data / Koordinat:** `IBM Plex Mono` (via `next/font/google`, *khusus* ukuran kecil 12px sampai 14px untuk koordinat GPS, kode pos `69474`, tanggal, dan angka tabular; tidak dipakai sebagai judul besar).
- **Skala Cair (Fluid Type):** memakai `clamp()` agar judul dan body selalu proporsional dari ponsel (360px) hingga layar lebar (1440px+), dengan panjang baris bacaan artikel dijaga pada `65ch` sampai `72ch`.
- **Ikonografi:** `@phosphor-icons/react` (bobot `regular` konsisten) + garis vektor SVG kustom untuk elemen rute/peta. **Alasan:** bobot garis yang lebih lembut dan serasi dengan *Fraunces*, sekaligus menghindari tampilan seragam library default AI. Ikon hanya dipakai jika memperjelas fungsi; nol emoji dekoratif.

---

## 4. Sistem Bentuk, Elevasi & Radius (R-10, R-11, R-12, R-13)

- **Radius Terkendali:** `4px` (input, tag data), `12px` (kartu konten/foto), `9999px` (hanya untuk tombol aksi primer/filter chip kecil). Dilarang membuat seluruh halaman berbentuk pil.
- **Elevasi Datar Berbatas Garis:** mayoritas permukaan duduk rata dengan batas tipis `1px solid rgba(19, 42, 58, 0.14)`. Bayangan lembut hanya dipakai pada elemen melayang nyata (navbar saat scroll, drawer mobile, popover peta, modal konfirmasi).
- **Glassmorphism & Glow:** `backdrop-filter: blur()` dibatasi maksimal 1 elemen (navbar lengket saat scroll); nol efek glow dekoratif.

---

## 5. Spesifikasi Bahasa Gerak, Smooth Scroll & Custom Cursor (R-19, R-39)

Mengikuti `motion-art-direction`, `gsap-web`, `60fps-animation`, dan `accessible-animation`:

- **Motion Personality:** **Calm-Soft / Premium Editorial** (berbobot, tenang seperti arus pesisir, nol efek bounce/memantul berlebihan).
- **Signature Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` untuk semua masuk/pendaratan; `cubic-bezier(0.4, 0, 1, 1)` untuk keluar (lebih cepat dari masuk).
- **Unit Waktu Dasar:** `0.4s` (mikro interaksi `0.15s` sampai `0.2s`, transisi halaman `0.35s`, reveal hero `0.7s`, stagger maksimal `60ms`).
- **Smooth Scroll:** `lenis` dijalankan dalam **satu loop tunggal** bersama `gsap.ticker` (`lenis.on("scroll", ScrollTrigger.update)` + `gsap.ticker.lagSmoothing(0)`). Otomatis nonaktif pada halaman `/admin/*` (agar scroll formulir/editor terasa instan) dan otomatis nonaktif saat `prefers-reduced-motion: reduce`.
- **Custom Cursor (Desktop Pointer Halus Saja):**
  - Dibangun dengan `gsap.quickTo` (`transform: translate3d`) tanpa re-render React, 60/120fps.
  - Mode konteks via atribut `data-cursor`: default (titik kecil tajam + cincin halus), `data-cursor="Lihat"` pada foto/galeri, `data-cursor="Baca"` pada kartu artikel, `data-cursor="Peta"` pada area peta, `data-cursor="Pesan"` pada kartu UMKM, serta tarikan magnetik halus (`<= 8px`) pada tombol CTA utama.
  - **Aturan Aksesibilitas:** otomatis mati total pada perangkat layar sentuh (`pointer: coarse`), pengguna keyboard, dan saat `prefers-reduced-motion: reduce`. Kursor sistem tetap menjaga `cursor: pointer` pada seluruh elemen interaktif (R-39).
- **Satu Momen Fokal per Bagian:**
  - Hero: `SplitText` reveal baris judul yang dibungkus `overflow: hidden` + *clip-path* pembuka foto pesisir.
  - Potensi Desa: transisi editorial berpindah antara 4 potensi (Pantai Totaleh, Kelapa & Siwalan, Ikan Teri, Kuliner Lapa) tanpa semua elemen melakukan fade-up seragam.
  - Hover kartu: kontainer luar tetap diam, hanya permukaan gambar/isi di dalam yang bergeser lembut agar tidak terjadi flicker pointer.

---

## 6. Ringkasan Alasan Keputusan Utama (R-31)

| Keputusan | Alasan Satu Baris |
| :--- | :--- |
| Palet Pasir (`#F5F1E8`) + Laut (`#132A3A`) + Gula Merah (`#A84520`) | Diambil langsung dari bentang fisik Pantai Totaleh, Selat Madura, dan kue Jalabiya khas kawasan Lapa, dengan seluruh pasangan teks lulus WCAG AA. |
| Pasangan *Fraunces* + *Plus Jakarta Sans* + *IBM Plex Mono* | Menggabungkan kehangatan majalah wisata pesisir dengan keterbacaan Bahasa Indonesia dan presisi data koordinat geografis. |
| Variasi komposisi antar section (RHYTHM 3) | Mencegah ritme kartu 3 kolom berulang; setiap pilar desa (Profil, Potensi, UMKM, Peta, Blog, Email) tampil dalam bentuk yang paling cocok bagi kontennya. |
| Panel Admin & Halaman Baca memakai dial tenang (ENERGY 1 / MOTION 1) | Pengelola desa menulis artikel butuh kecepatan dan kejelasan kerja, bukan animasi dekoratif yang menghambat. |
| Placeholder media & data berlabel jujur (R-23, R-38) | Menjaga kejujuran fakta desa sembari memudahkan penggantian cepat saat foto resmi dan data Pemdes tersedia. |
