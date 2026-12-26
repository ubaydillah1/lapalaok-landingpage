export interface DusunInfo {
  id: string;
  name: string;
  character: string;
  focus: string;
  description: string;
  coordinates: [number, number]; // [lng, lat]
  isPlaceholderDetail?: boolean;
}

export interface PotentialItem {
  id: string;
  slug: string;
  title: string;
  sector: string;
  locationLabel: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  isFeatured?: boolean;
}

export interface UmkmItem {
  id: string;
  slug: string;
  name: string;
  category: "Kuliner" | "Olahan Laut" | "Hasil Bumi" | "Kerajinan";
  dusun: string;
  shortDesc: string;
  story: string;
  products: {
    name: string;
    priceRange: string;
    unit: string;
  }[];
  whatsappNumber: string;
  image: string;
  imageAlt: string;
  isPlaceholder?: boolean;
}

export interface MapPoi {
  id: string;
  name: string;
  category: "Pemerintahan" | "Wisata" | "Dusun" | "UMKM" | "Akses";
  coordinates: [number, number]; // [lng, lat]
  description: string;
  note?: string;
}

export interface ContactDirectoryItem {
  id: string;
  role: string;
  unit: string;
  email: string;
  responseScope: string;
  isPlaceholder?: boolean;
}

export type PostStatus = "draft" | "published";

export interface BlogCategory {
  slug: string;
  name: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentMd: string;
  coverUrl: string;
  categorySlug: string;
  authorName: string;
  status: PostStatus;
  readingTimeMin: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  isSeed?: boolean;
}

export interface AuthSession {
  email: string;
  name: string;
  role: "admin";
  provider: "demo" | "supabase";
}
