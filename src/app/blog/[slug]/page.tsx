import { SEED_BLOG_POSTS } from "@/data/seed-posts";
import { BlogArticleView } from "@/components/blog/BlogArticleView";
import { SITE_URL, buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seed = SEED_BLOG_POSTS.find((p) => p.slug === slug);
  if (!seed) {
    return buildMetadata({
      title: "Artikel Desa Lapa Laok",
      description: "Membaca publikasi dan kabar terbaru dari Desa Lapa Laok.",
      path: `/blog/${slug}`,
    });
  }
  return buildMetadata({
    title: seed.title,
    description: seed.excerpt,
    path: `/blog/${seed.slug}`,
    image: seed.coverUrl,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seed = SEED_BLOG_POSTS.find((p) => p.slug === slug) ?? null;

  const jsonLd = seed
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: seed.title,
        description: seed.excerpt,
        datePublished: seed.publishedAt,
        author: {
          "@type": "Person",
          name: seed.authorName,
        },
        mainEntityOfPage: `${SITE_URL}/blog/${seed.slug}`,
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <BlogArticleView initialPost={seed} slug={slug} />
    </>
  );
}
