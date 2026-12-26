import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#132A3A",
          color: "#F5F1E8",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#C9D3D9",
          }}
        >
          <span>KECAMATAN DUNGKEK · KABUPATEN SUMENEP</span>
          <span>6°58&apos;24&quot;S 114°06&apos;30&quot;E</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Desa Lapa Laok
          </span>
          <span style={{ fontSize: 32, color: "#C9D3D9", maxWidth: 900 }}>
            Pantai Totaleh, empat dusun, sentra kelapa &amp; siwalan, perikanan
            ikan teri, serta UMKM kuliner khas pesisir timur Madura.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#E8835C",
          }}
        >
          <span>Profil Desa · Potensi · UMKM · Peta Interaktif · Kabar Desa</span>
        </div>
      </div>
    ),
    size
  );
}
