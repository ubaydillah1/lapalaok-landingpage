-- Skema Database Blog Desa Lapa Laok (Siap untuk Supabase Postgres + RLS)

create extension if not exists "pgcrypto";

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content_md text not null,
  cover_url text not null default '/images/pantai-totaleh.jpg',
  category_slug text not null references public.categories(slug) on update cascade,
  author_name text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  reading_time_min integer not null default 3,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_posts_status_published_at
  on public.posts (status, published_at desc);

create index if not exists idx_posts_slug
  on public.posts (slug);

alter table public.categories enable row level security;
alter table public.posts enable row level security;

-- Publik dapat membaca kategori
create policy "Public read categories"
  on public.categories for select
  using (true);

-- Publik hanya dapat membaca artikel yang sudah terbit
create policy "Public read published posts"
  on public.posts for select
  using (status = 'published');

-- Admin terautentikasi dapat membaca dan mengelola semua kategori & artikel
create policy "Authenticated manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage posts"
  on public.posts for all
  to authenticated
  using (true)
  with check (true);

insert into public.categories (name, slug)
values
  ('Wisata Bahari', 'wisata-bahari'),
  ('Kabar Desa', 'kabar-desa'),
  ('Kuliner & UMKM', 'kuliner-umkm'),
  ('Pertanian & Laut', 'pertanian-laut')
on conflict (slug) do nothing;
