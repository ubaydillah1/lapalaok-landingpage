import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileDusunSection } from "@/components/sections/ProfileDusunSection";
import { PotentialShowcase } from "@/components/sections/PotentialShowcase";
import { UmkmHighlightSection } from "@/components/sections/UmkmHighlightSection";
import { MapPreviewSection } from "@/components/sections/MapPreviewSection";
import { LatestBlogSection } from "@/components/sections/LatestBlogSection";
import { ContactDirectorySection } from "@/components/sections/ContactDirectorySection";
import { DUSUN_LIST, VILLAGE_PROFILE } from "@/data/village";
import { SITE_URL, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Desa Lapa Laok, Dungkek, Sumenep | Profil, Pantai Totaleh & UMKM",
  description:
    "Informasi lengkap Desa Lapa Laok, Kecamatan Dungkek, Kabupaten Sumenep, Jawa Timur (Kode Pos 69474): profil 4 dusun, wisata Pantai Totaleh, UMKM lokal, peta interaktif, dan artikel desa.",
  path: "/",
});

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Desa Lapa Laok",
        alternateName: ["Lapa Laok", "Desa Lapa Laok Dungkek Sumenep"],
        url: SITE_URL,
        inLanguage: "id-ID",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/blog?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Place",
        name: VILLAGE_PROFILE.name,
        alternateName: "Lapa Laok",
        description:
          "Desa pesisir dan agraris di Kecamatan Dungkek, Kabupaten Sumenep, ujung timur Pulau Madura (kode pos 69474).",
        url: SITE_URL,
        geo: {
          "@type": "GeoCoordinates",
          latitude: VILLAGE_PROFILE.coordinates.lat,
          longitude: VILLAGE_PROFILE.coordinates.lng,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dungkek",
          addressRegion: "Jawa Timur",
          postalCode: VILLAGE_PROFILE.postalCode,
          addressCountry: "ID",
        },
        containsPlace: DUSUN_LIST.map((d) => ({
          "@type": "Place",
          name: d.name,
          description: d.focus,
        })),
      },
      {
        "@type": "TouristAttraction",
        name: "Pantai Totaleh Desa Lapa Laok",
        description:
          "Pantai berpasir cokelat dengan rimbun pohon kelapa dan panorama Pulau Sapudi, Poteran, serta Gili Iyang di Desa Lapa Laok, Dungkek, Sumenep.",
        isAccessibleForFree: true,
        publicAccess: true,
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Di mana lokasi Desa Lapa Laok?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Desa Lapa Laok terletak di Kecamatan Dungkek, Kabupaten Sumenep, Provinsi Jawa Timur (ujung timur Pulau Madura), berjarak sekitar 30 kilometer dari pusat Kota Sumenep dengan kode pos 69474.",
            },
          },
          {
            "@type": "Question",
            name: "Apa saja dusun yang ada di Desa Lapa Laok?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Desa Lapa Laok terbagi menjadi empat dusun, yaitu Dusun Bujaan, Dusun Todingding, Dusun Buraja, dan Dusun Buddi.",
            },
          },
          {
            "@type": "Question",
            name: "Apa destinasi wisata unggulan di Desa Lapa Laok?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Destinasi unggulan Desa Lapa Laok adalah Pantai Totaleh yang memiliki pasir cokelat, deretan pohon kelapa, dan panorama langsung ke Pulau Sapudi, Pulau Poteran, dan Pulau Gili Iyang.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <ProfileDusunSection />
      <PotentialShowcase />
      <UmkmHighlightSection />
      <MapPreviewSection />
      <LatestBlogSection />
      <ContactDirectorySection />
    </>
  );
}
