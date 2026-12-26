import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Desa Lapa Laok | Dungkek, Sumenep",
    short_name: "Lapa Laok",
    description:
      "Portal profil, Pantai Totaleh, UMKM, peta wilayah, dan kabar Desa Lapa Laok, Kec. Dungkek, Kab. Sumenep.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F1E8",
    theme_color: "#132A3A",
    lang: "id",
  };
}
