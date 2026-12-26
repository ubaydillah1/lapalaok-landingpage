import type {
  BlogCategory,
  ContactDirectoryItem,
  DusunInfo,
  MapPoi,
  PotentialItem,
  UmkmItem,
} from "@/types";

export const VILLAGE_PROFILE = {
  name: "Desa Lapa Laok",
  district: "Kecamatan Dungkek",
  regency: "Kabupaten Sumenep",
  province: "Jawa Timur",
  postalCode: "69474",
  kemendagriCode: "35.29.18.2012",
  coordinates: {
    lat: -6.9733,
    lng: 114.1083,
    dms: "6°58'24\"S 114°06'30\"E",
  },
  elevationMeters: "5 hingga 40 mdpl",
  distanceFromSumenepKm: "±30 km dari pusat Kota Sumenep",
  estimatedPopulation: {
    total: "±2.370 jiwa",
    male: "1.144 jiwa",
    female: "1.226 jiwa",
    note: "[DATA ESTIMASI PUBLIK] Menunggu pemutakhiran data kependudukan terbaru dari Pemerintah Desa.",
  },
  boundaries: [
    { direction: "Utara", border: "Desa Lapa Daya" },
    { direction: "Timur", border: "Laut Jawa" },
    { direction: "Selatan", border: "Selat Madura" },
    { direction: "Barat", border: "Desa Dungkek" },
  ],
  serviceHours: {
    days: "Senin hingga Jumat",
    hours: "08.00 - 14.00 WIB",
    note: "[JADWAL STANDAR LAYANAN DESA] Disesuaikan dengan jam operasional Balai Desa setempat.",
  },
  officialsPlaceholder: [
    {
      role: "Kepala Desa",
      name: "[DATA PERANGKAT DESA]",
      note: "Akan diisi nama pejabat resmi oleh admin desa.",
    },
    {
      role: "Sekretaris Desa",
      name: "[DATA PERANGKAT DESA]",
      note: "Koordinator administrasi surat dan layanan publik.",
    },
    {
      role: "Ketua Pokdarwis Pantai Totaleh",
      name: "[DATA PENGELOLA WISATA]",
      note: "Pengelola kawasan wisata bahari dan kebersihan pesisir.",
    },
  ],
};

export const DUSUN_LIST: DusunInfo[] = [
  {
    id: "bujaan",
    name: "Dusun Bujaan",
    character: "Pesisir & Gerbang Selatan",
    focus: "Akses menuju garis pantai, tambatan perahu nelayan, dan jalur wisata pesisir.",
    description:
      "Berada di sisi pesisir yang menghadap langsung ke perairan Selat Madura. Aktivitas warga lekat dengan laut, perahu nelayan tradisional, dan pengolahan hasil tangkapan pesisir.",
    coordinates: [114.1095, -6.9765],
    isPlaceholderDetail: true,
  },
  {
    id: "todingding",
    name: "Dusun Todingding",
    character: "Sentra Kelapa & Siwalan",
    focus: "Hamparan kebun kelapa, siwalan, dan lahan pertanian daratan.",
    description:
      "Menempati dataran yang lebih teduh dengan tutupan pohon kelapa dan siwalan yang rapat. Banyak warga mengelola hasil bumi, gula siwalan, serta komoditas cabai jamu.",
    coordinates: [114.1045, -6.9722],
    isPlaceholderDetail: true,
  },
  {
    id: "buraja",
    name: "Dusun Buraja",
    character: "Permukiman & Kuliner Rumahan",
    focus: "Aktivitas ekonomi rumah tangga, jajanan tradisional kawasan Lapa, dan kerajinan.",
    description:
      "Kawasan permukiman warga yang menjaga tradisi pangan lokal seperti olahan ketan lopes dan kue bersalut gula merah yang dipasarkan hingga Pasar Dungkek.",
    coordinates: [114.1072, -6.9708],
    isPlaceholderDetail: true,
  },
  {
    id: "buddi",
    name: "Dusun Buddi",
    character: "Agraria & Pertanian Musiman",
    focus: "Lahan padi, kacang-kacangan, kedelai, dan semangka pesisir.",
    description:
      "Wilayah agraris desa di ketinggian daratan sedang yang menopang ketahanan pangan rumah tangga, sekaligus menjadi penghubung jalur menuju desa tetangga.",
    coordinates: [114.1112, -6.9718],
    isPlaceholderDetail: true,
  },
];

export const POTENTIALS_LIST: PotentialItem[] = [
  {
    id: "pantai-totaleh",
    slug: "pantai-totaleh",
    title: "Pantai Totaleh",
    sector: "Wisata Bahari",
    locationLabel: "Pesisir Timur & Selatan Lapa Laok",
    summary:
      "Pantai berpasir cokelat yang teduh di bawah rimbun pohon kelapa, serumpun dengan karakter Pantai Lombang. Dari bibir pantainya, cakrawala terbuka langsung ke Pulau Sapudi, Pulau Poteran, dan Pulau Gili Iyang.",
    highlights: [
      "Panorama tiga pulau sekaligus (Sapudi, Poteran, Gili Iyang) saat cuaca cerah.",
      "Garis pantai tenang dengan deretan pohon kelapa alami sebagai peneduh.",
      "Berjarak sekitar 30 km ke arah timur dari pusat Kota Sumenep melalui jalur Dungkek.",
    ],
    image: "/images/pantai-totaleh.jpg",
    imageAlt:
      "Pemandangan Pantai Totaleh berpasir cokelat dengan deretan pohon kelapa dan siluet pulau di kejauhan",
    imageCaption: "[ILUSTRASI SEMENTARA] Lanskap Pantai Totaleh menghadap Selat Madura.",
    isFeatured: true,
  },
  {
    id: "kelapa-siwalan",
    slug: "kelapa-dan-siwalan",
    title: "Kelapa, Siwalan & Cabai Jamu",
    sector: "Pertanian & Perkebunan",
    locationLabel: "Daratan 5 hingga 40 mdpl",
    summary:
      "Kecamatan Dungkek dikenal sebagai salah satu basis produksi kelapa terbesar di Sumenep, dan Lapa Laok menyumbang hamparan kebun kelapa, pohon siwalan, cabai jamu, semangka, padi, serta kedelai.",
    highlights: [
      "Kelapa tua dan kelapa muda dipasok untuk konsumsi harian maupun bahan baku kopra dan kue tradisional.",
      "Cabai jamu menjadi komoditas rempah bernilai tambah bagi petani lahan kering.",
      "Buah siwalan dan legen segar tersedia mengikuti musim panen warga.",
    ],
    image: "/images/hero-totaleh.jpg",
    imageAlt: "Deretan pohon kelapa pesisir di Desa Lapa Laok pada cahaya pagi",
    imageCaption: "[ILUSTRASI SEMENTARA] Rimbun kelapa di sepanjang pesisir menuju kebun warga.",
  },
  {
    id: "perikanan-teri",
    slug: "perikanan-ikan-teri",
    title: "Ikan Teri & Hasil Laut Selat Madura",
    sector: "Perikanan Pesisir",
    locationLabel: "Perairan Timur & Selatan",
    summary:
      "Berbatasan langsung dengan Laut Jawa di timur dan Selat Madura di selatan membuat nelayan Lapa Laok aktif melaut setiap pagi. Ikan teri menjadi komoditas laut yang paling dikenal untuk diolah maupun dikeringkan.",
    highlights: [
      "Hasil tangkapan ikan teri segar dan teri kering olahan rumah tangga.",
      "Lokasi desa dekat dengan gerbang penyeberangan laut di Kecamatan Dungkek.",
      "Ekonomi pesisir yang melibatkan nelayan tangkap dan pengolah ikan skala keluarga.",
    ],
    image: "/images/perikanan-teri.jpg",
    imageAlt: "Perahu nelayan tradisional di perairan tenang Selat Madura saat fajar di Desa Lapa Laok",
    imageCaption: "[ILUSTRASI SEMENTARA] Perahu nelayan pesisir selatan Lapa Laok saat fajar.",
  },
  {
    id: "kuliner-warisan",
    slug: "kuliner-warisan-lapa",
    title: "Warisan Kuliner Kawasan Lapa",
    sector: "Budaya & Pangan Lokal",
    locationLabel: "Jaringan Pasar Dungkek & Sumenep",
    summary:
      "Kawasan Lapa (Lapa Laok, Lapa Daya, dan Lapa Taman) terkenal menjaga resep jajanan tradisional berbahan kelapa, ketan, dan gula merah seperti Jalabiya serta Lopes Palotan.",
    highlights: [
      "Jalabiya dengan bagian luar renyah berlapis gula merah cair yang legit.",
      "Lopes Palotan berbahan beras ketan bundar dengan taburan kelapa parut muda.",
      "Diproduksi turun-temurun oleh kelompok ibu rumah tangga menuju Pasar Dungkek.",
    ],
    image: "/images/kuliner-jalabiya.jpg",
    imageAlt: "Kue Jalabiya bersalut gula merah dan lopes ketan di atas nampan anyaman bambu",
    imageCaption: "[ILUSTRASI SEMENTARA] Sajian Jalabiya dan Lopes Palotan khas kawasan Lapa.",
  },
];

export const UMKM_LIST: UmkmItem[] = [
  {
    id: "umkm-1",
    slug: "dapur-jalabiya-buraja",
    name: "Dapur Jalabiya Buraja [CONTOH UMKM]",
    category: "Kuliner",
    dusun: "Dusun Buraja",
    shortDesc:
      "Usaha rumahan kue Jalabiya gula merah dan Lopes Palotan untuk suguhan keluarga maupun oleh-oleh.",
    story:
      "Mengolah adonan tepung pilihan dan gula merah masak tanpa pemanis buatan. Diproduksi setiap subuh untuk memenuhi pesanan pasar pagi di Kecamatan Dungkek serta tamu wisata yang singgah ke Lapa Laok.",
    products: [
      { name: "Jalabiya Gula Merah (Isi 10)", priceRange: "Rp 15.000", unit: "besek" },
      { name: "Lopes Palotan Kelapa Muda", priceRange: "Rp 12.000", unit: "porsi" },
    ],
    whatsappNumber: "6281200000001",
    image: "/images/kuliner-jalabiya.jpg",
    imageAlt: "Kue Jalabiya gula merah dan lopes ketan di nampan bambu",
    isPlaceholder: true,
  },
  {
    id: "umkm-2",
    slug: "teri-pesisir-bujaan",
    name: "Olahan Teri Pesisir Bujaan [CONTOH UMKM]",
    category: "Olahan Laut",
    dusun: "Dusun Bujaan",
    shortDesc:
      "Ikan teri kering pilihan dan sambal teri kemasan dari tangkapan harian nelayan pesisir Lapa Laok.",
    story:
      "Ikan teri segar disortir langsung saat perahu merapat di pesisir selatan, lalu dijemur di atas para-para bersih di bawah terik matahari pantai agar tetap renyah dan higienis.",
    products: [
      { name: "Teri Nasi Kering Kemasan 250g", priceRange: "Rp 32.000", unit: "kemasan" },
      { name: "Sambal Teri Madura Botol 180g", priceRange: "Rp 28.000", unit: "botol" },
    ],
    whatsappNumber: "6281200000002",
    image: "/images/perikanan-teri.jpg",
    imageAlt: "Perahu nelayan dan aktivitas perikanan ikan teri Desa Lapa Laok",
    isPlaceholder: true,
  },
  {
    id: "umkm-3",
    slug: "kebun-kelapa-todingding",
    name: "Kelompok Tani Kelapa Todingding [CONTOH UMKM]",
    category: "Hasil Bumi",
    dusun: "Dusun Todingding",
    shortDesc:
      "Kelapa kupas, gula siwalan cetak, dan cabai jamu kering dari kebun warga dataran Todingding.",
    story:
      "Memanfaatkan potensi kelapa dan siwalan di Kecamatan Dungkek dengan pengolahan alami untuk kebutuhan dapur, toko kue lokal, hingga pengepul jamu tradisional di Sumenep.",
    products: [
      { name: "Gula Siwalan Cetak (500g)", priceRange: "Rp 22.000", unit: "kemasan" },
      { name: "Cabai Jamu Kering Pilihan (250g)", priceRange: "Rp 35.000", unit: "bungkus" },
    ],
    whatsappNumber: "6281200000003",
    image: "/images/hero-totaleh.jpg",
    imageAlt: "Kebun kelapa pesisir di Dusun Todingding",
    isPlaceholder: true,
  },
  {
    id: "umkm-4",
    slug: "anyaman-lontar-buddi",
    name: "Anyaman Daun Lontar Buddi [CONTOH UMKM]",
    category: "Kerajinan",
    dusun: "Dusun Buddi",
    shortDesc:
      "Keranjang suguhan, tampah kecil, dan wadah oleh-oleh dari daun siwalan/lontar serta bambu.",
    story:
      "Memanfaatkan pelepah dan daun siwalan yang melimpah di sekitar desa menjadi wadah kemasan alami untuk jajanan pasar dan bingkisan wisata Pantai Totaleh.",
    products: [
      { name: "Besek Anyaman Lontar (Set 5)", priceRange: "Rp 25.000", unit: "set" },
      { name: "Keranjang Oleh-Oleh Pesisir", priceRange: "Rp 40.000", unit: "buah" },
    ],
    whatsappNumber: "6281200000004",
    image: "/images/kuliner-jalabiya.jpg",
    imageAlt: "Anyaman bambu dan daun lontar untuk kemasan jajanan desa",
    isPlaceholder: true,
  },
];

export const MAP_POIS: MapPoi[] = [
  {
    id: "balai-desa",
    name: "Balai Desa Lapa Laok [TITIK ESTIMASI]",
    category: "Pemerintahan",
    coordinates: [114.1083, -6.9733],
    description: "Pusat administrasi, layanan surat warga, dan informasi resmi Desa Lapa Laok.",
    note: "Kode Pos 69474 · Kec. Dungkek",
  },
  {
    id: "pantai-totaleh",
    name: "Pantai Totaleh [TITIK ESTIMASI]",
    category: "Wisata",
    coordinates: [114.1132, -6.9792],
    description:
      "Destinasi wisata bahari berpasir cokelat dengan rimbun kelapa dan panorama Pulau Sapudi, Poteran, serta Gili Iyang.",
    note: "Akses utama pengunjung dari jalur Dungkek",
  },
  {
    id: "dusun-bujaan",
    name: "Dusun Bujaan",
    category: "Dusun",
    coordinates: [114.1095, -6.9765],
    description: "Wilayah pesisir selatan desa dengan aktivitas nelayan dan olahan ikan teri.",
  },
  {
    id: "dusun-todingding",
    name: "Dusun Todingding",
    category: "Dusun",
    coordinates: [114.1045, -6.9722],
    description: "Sentra kebun kelapa, siwalan, dan cabai jamu.",
  },
  {
    id: "dusun-buraja",
    name: "Dusun Buraja",
    category: "Dusun",
    coordinates: [114.1072, -6.9708],
    description: "Permukiman warga dan sentra kuliner jajanan tradisional.",
  },
  {
    id: "dusun-buddi",
    name: "Dusun Buddi",
    category: "Dusun",
    coordinates: [114.1112, -6.9718],
    description: "Kawasan agraria padi, kacang-kacangan, kedelai, dan semangka.",
  },
  {
    id: "pelabuhan-dungkek",
    name: "Pelabuhan & Pasar Dungkek",
    category: "Akses",
    coordinates: [114.0938, -6.9825],
    description:
      "Simpul transportasi terdekat menuju Kota Sumenep (±30 km) dan penyeberangan ke Pulau Gili Iyang.",
  },
];

export const CONTACT_DIRECTORY: ContactDirectoryItem[] = [
  {
    id: "pemdes",
    role: "Sekretariat Pemerintah Desa",
    unit: "Balai Desa Lapa Laok",
    email: "pemdes@lapalaok-desa.example",
    responseScope: "Surat-menyurat resmi, administrasi kependudukan, dan undangan kegiatan desa.",
    isPlaceholder: true,
  },
  {
    id: "wisata",
    role: "Pokdarwis Pantai Totaleh",
    unit: "Bidang Pariwisata & Kunjungan",
    email: "wisata@lapalaok-desa.example",
    responseScope: "Koordinasi rombongan wisata, penelitian kampus, dan kegiatan bersih pantai.",
    isPlaceholder: true,
  },
  {
    id: "umkm",
    role: "Koordinator UMKM & Ekonomi Kreatif",
    unit: "BUMDes / Paguyuban UMKM",
    email: "umkm@lapalaok-desa.example",
    responseScope: "Pemesanan grosir produk lokal, pendataan pelaku usaha, dan kemitraan oleh-oleh.",
    isPlaceholder: true,
  },
  {
    id: "redaksi",
    role: "Admin Website & Redaksi Kabar Desa",
    unit: "Publikasi Digital Desa",
    email: "redaksi@lapalaok-desa.example",
    responseScope: "Pengiriman berita warga, pembaruan data profil/UMKM, dan klarifikasi informasi.",
    isPlaceholder: true,
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "wisata-bahari", name: "Wisata Bahari" },
  { slug: "kabar-desa", name: "Kabar Desa" },
  { slug: "kuliner-umkm", name: "Kuliner & UMKM" },
  { slug: "pertanian-laut", name: "Pertanian & Laut" },
];
