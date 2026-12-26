import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lapalaok.vercel.app";

export const SITE_NAME = "Desa Lapa Laok";

export const PRIMARY_KEYWORDS = [
  "Lapa Laok",
  "Desa Lapa Laok",
  "Lapa Laok Dungkek",
  "Desa Lapa Laok Sumenep",
  "Pantai Totaleh Lapa Laok",
  "Wisata Lapa Laok Madura",
  "UMKM Lapa Laok",
  "Kode Pos Lapa Laok 69474",
  "Dusun Bujaan Todingding Buraja Buddi",
  "Jalabiya Dungkek Sumenep",
];

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero-totaleh.jpg",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = new URL(path, SITE_URL).toString();
  return {
    title,
    description,
    keywords: [...PRIMARY_KEYWORDS, ...keywords],
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
