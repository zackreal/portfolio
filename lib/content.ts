import type { SymbolName } from "@/components/symbols";

export type Lang = "id" | "en";
export type Text = Record<Lang, string>;

export interface Project {
  /** Dipakai untuk tautan (#id) dan nama berkas gambarnya. */
  id: string;
  name: string;
  symbol: SymbolName;
  /** Jenis proyek dalam dua atau tiga kata. */
  kind: Text;
  tagline: Text;
  context: Text;
  story: Text;
  detail: Text;
  stack: string[];
  /** Keterangan tiap gambar. Berkasnya ada di public/proyek dengan nama `<id>-<urutan>.webp`. */
  shots: Text[];
  demo: string | null;
  /** Halaman di situs ini untuk mencoba bagian utama proyeknya. */
  tryPath?: string;
  code: string;
}

export const projects: Project[] = [
  {
    id: "bumi",
    name: "Bumi Charcoal",
    symbol: "bumi",
    kind: { id: "Pelacakan ekspor", en: "Export tracking" },
    tagline: { id: "Melacak order ekspor dari pabrik sampai pelabuhan tujuan", en: "Tracking export orders from factory to destination port" },
    context: { id: "Zavilum, 2026", en: "Zavilum, 2026" },
    story: {
      id: "Website untuk eksportir briket arang tempurung kelapa. Calon pembeli meminta harga lewat website, permintaannya diubah admin menjadi order, lalu pembeli bisa melihat sendiri posisi barangnya dalam 10 tahap.",
      en: "A website for an exporter of coconut shell charcoal briquettes. Buyers request a quote online, the admin turns it into an order, and buyers follow their shipment through 10 stages.",
    },
    detail: {
      id: "Kalau tanggal tiba mundur atau ada kendala yang belum selesai, order otomatis berubah kuning atau merah. Jadi pemilik langsung tahu mana yang harus dilihat dulu.",
      en: "When the arrival date slips or an issue stays open, the order turns yellow or red by itself, so the owner knows what to look at first.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma"],
    shots: [
      { id: "Halaman depan untuk calon pembeli luar negeri", en: "Front page for overseas buyers" },
      { id: "Portal admin: semua order, tahap, dan tanggal tibanya", en: "Admin portal: every order, its stage, and arrival date" },
      { id: "Portal pemilik: ringkasan dan order yang perlu perhatian", en: "Owner portal: overview and orders that need attention" },
      { id: "Portal pembeli: posisi order dan dokumen ekspornya", en: "Buyer portal: order position and export documents" },
    ],
    demo: "https://zackreal.github.io/SystemLacak/",
    code: "https://github.com/zackreal/SystemLacak",
  },
  {
    id: "cleankilo",
    name: "CleanKilo",
    symbol: "cleankilo",
    kind: { id: "CRM laundry", en: "Laundry CRM" },
    tagline: { id: "Mengingat pelanggan laundry, bukan cuma cuciannya", en: "Remembering laundry customers, not just their laundry" },
    context: { id: "Zavilum, 2026", en: "Zavilum, 2026" },
    story: {
      id: "Aplikasi dengan dua sisi. Admin mengatur order, pembayaran, dan keluhan. Pelanggan memesan antar-jemput, melihat sampai mana cuciannya, dan menukar poin.",
      en: "An app with two sides. The admin handles orders, payments, and complaints. Customers book a pickup, see how far their laundry is, and redeem points.",
    },
    detail: {
      id: "Pelanggan dikelompokkan dari kapan terakhir datang, seberapa sering, dan berapa belanjanya. Yang lama tidak kembali ditandai, supaya bisa dikirimi promo sebelum benar-benar pergi.",
      en: "Customers are grouped by how recently they came, how often, and how much they spent. Those who have not returned are flagged, so they can get an offer before they leave for good.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    shots: [
      { id: "Ringkasan bisnis untuk admin", en: "Business overview for the admin" },
      { id: "Order bergerak dari diterima sampai selesai", en: "Orders move from received to done" },
      { id: "Pengelompokan pelanggan (RFM)", en: "Customer segments (RFM)" },
      { id: "Pelanggan yang mulai menghilang", en: "Customers who are drifting away" },
      { id: "Tampilan untuk pelanggan", en: "What the customer sees" },
    ],
    demo: "https://zackreal.github.io/clean-kilo/",
    code: "https://github.com/zackreal/clean-kilo",
  },
  {
    id: "yieldpulse",
    name: "YieldPulse",
    symbol: "yieldpulse",
    kind: { id: "Harga dinamis", en: "Dynamic pricing" },
    tagline: { id: "Menghitung diskon sebelum barang keburu basi", en: "Working out the discount before stock goes bad" },
    context: { id: "Zavilum, 2026", en: "Zavilum, 2026" },
    story: {
      id: "Diskon terlalu cepat bikin rugi, terlalu lambat barangnya terbuang. YieldPulse menghitung harga yang disarankan dari sisa stok, sisa hari, modal, dan seberapa peka pembeli terhadap harga.",
      en: "Discount too early and you lose margin, too late and the stock is wasted. YieldPulse suggests a price from the stock left, days left, cost, and how sensitive buyers are to price.",
    },
    detail: {
      id: "Perhitungannya memakai dynamic programming (persamaan Bellman), dengan batas harga terendah supaya diskonnya tidak kebablasan. Ada juga halaman kasir dan hak akses untuk empat peran.",
      en: "It uses dynamic programming (the Bellman equation), with a price floor so discounts never go too far. There is also a checkout page and access rights for four roles.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "MySQL", "Redis", "Three.js"],
    shots: [
      { id: "Tabel harga yang disarankan menurut stok dan sisa hari", en: "Suggested prices by stock and days left" },
      { id: "Rancangan halaman simulasi, angkanya masih contoh", en: "Simulation page design, still with sample numbers" },
    ],
    demo: null,
    tryPath: "/yieldpulse",
    code: "https://github.com/zackreal/yield-pulse",
  },
  {
    id: "jurusanku",
    name: "JurusanKu",
    symbol: "jurusanku",
    kind: { id: "Pemilihan jurusan", en: "Choosing a major" },
    tagline: { id: "Memilih jurusan kuliah dengan hitungan, bukan tebakan", en: "Choosing a major with numbers instead of guesses" },
    context: { id: "Zavilum, 2026", en: "Zavilum, 2026" },
    story: {
      id: "Siswa SMA dan SMK mengisi nilai rapor dan 30 pertanyaan. Hasilnya dibandingkan dengan 57 program studi, lalu keluar peringkat jurusan yang paling cocok.",
      en: "High school students enter their grades and answer 30 questions. The result is compared with 57 study programmes and ranked by fit.",
    },
    detail: {
      id: "Metodenya Profile Matching: 60% dari kemampuan inti, 40% dari pendukung. Hitungannya bisa dibuka satu per satu, dan hasilnya bisa diunduh sebagai PDF.",
      en: "It uses Profile Matching: 60% core skills, 40% supporting ones. Every calculation can be opened and checked, and the result can be saved as a PDF.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    shots: [
      { id: "Tiga jurusan teratas beserta nilainya", en: "The top three majors with their scores" },
      { id: "Perbandingan kemampuan siswa dengan target jurusan", en: "Student profile compared with the target" },
      { id: "Halaman depan", en: "Front page" },
    ],
    demo: "https://zackreal.github.io/spk-jurusanku/",
    code: "https://github.com/zackreal/spk-jurusanku",
  },
  {
    id: "sales",
    name: "Sales Dashboard",
    symbol: "sales",
    kind: { id: "Laporan penjualan", en: "Sales reports" },
    tagline: { id: "Membaca penjualan setahun dalam satu layar", en: "A year of sales on one screen" },
    context: { id: "Zavilum, 2026", en: "Zavilum, 2026" },
    story: {
      id: "Data transaksi 2024 ditampilkan sebagai grafik tren bulanan, wilayah, kategori, dan tenaga penjual.",
      en: "Transactions from 2024 shown as charts of monthly trend, region, category, and sales rep.",
    },
    detail: {
      id: "Pilih wilayah, kategori, tipe pelanggan, atau kanal, dan semua grafiknya ikut berubah.",
      en: "Pick a region, category, customer type, or channel, and every chart updates.",
    },
    stack: ["JavaScript", "Chart.js", "Tailwind CSS"],
    shots: [
      { id: "Filter, ringkasan, dan tren bulanan", en: "Filters, summary, and monthly trend" },
      { id: "Performa tenaga penjual dan tipe pelanggan", en: "Sales rep performance and customer types" },
    ],
    demo: null,
    code: "https://github.com/zackreal/sales_dashboard_ibm",
  },
];

export interface Experience {
  role: Text;
  company: string;
  period: Text;
  points: Text[];
  /** Tampilkan semua `projects` di dalam kartunya. */
  hasProjects?: boolean;
}

export const experiences: Experience[] = [
  {
    role: { id: "Frontend developer dan UI engineer", en: "Frontend developer and UI engineer" },
    company: "Zavilum",
    period: { id: "2025 sampai sekarang", en: "2025 to present" },
    points: [
      { id: "Mengembangkan GlowPOS, aplikasi kasir salon, dengan Nuxt 3, Prisma, dan PostgreSQL.", en: "Developing GlowPOS, a salon checkout app, with Nuxt 3, Prisma, and PostgreSQL." },
      { id: "Merancang antarmuka dan design system di Figma, lalu menerapkannya ke kode.", en: "Designing the interface and design system in Figma, then building it in code." },
      { id: "Membuat portal terpisah untuk admin, pemilik, dan pembeli, masing-masing hanya melihat yang mereka perlukan.", en: "Building separate portals for admins, owners, and buyers, each showing only what they need." },
      { id: "Menulis hitungan di balik layarnya: harga dinamis, pengelompokan pelanggan, dan peringkat jurusan.", en: "Writing the logic behind the screens: dynamic pricing, customer grouping, and ranking study programmes." },
    ],
    hasProjects: true,
  },
  {
    role: { id: "Developer dan data analyst", en: "Developer and data analyst" },
    company: "LPDB-KUMKM",
    period: { id: "Januari sampai Maret 2026", en: "January to March 2026" },
    points: [
      { id: "Membuat SIMAD, sistem arsip digital, dari rancangan database sampai hak akses tiap pengguna.", en: "Built SIMAD, a digital archive system, from the database design to access rights for each user." },
      { id: "Menulis pembaca PDF, audit log, dan REST API dengan Node.js dan Express.", en: "Wrote the PDF reader, audit log, and REST API with Node.js and Express." },
      { id: "Menulis panduan pengguna dan menyelesaikan berita acara serah terima (BAST).", en: "Wrote the user guide and completed the official handover." },
    ],
  },
];

/** Teknologi yang dipakai untuk membangun situs ini. */
export const thisSiteStack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"];

/** Pernah dipakai di luar proyek yang ditampilkan. */
export const otherTools = ["Node.js", "Express", "Nuxt 3", "Vue.js", "PostgreSQL", "Django", "Laravel", "PHP", "Figma", "BPMN 2.0", "CRISP-DM", "Git"];

/** Fotonya ditaruh di public/sertifikat dengan nama `<id>.jpg` (boleh png atau webp). */
export const certificates = [
  { id: "bpmn", title: "Business Process Modeling & Notation (BPMN 2.0)", issuer: "UPN \"Veteran\" Jakarta", year: "2026" },
  { id: "fullstack", title: "Fullstack Web Development & Database Systems", issuer: "Academic Project & Intensive Certification", year: "2025" },
  { id: "data-mining", title: "Data Mining & CRISP-DM Methodology", issuer: "Sistem Informasi UPNVJ", year: "2025" },
  { id: "enterprise", title: "Enterprise Information Systems Architecture", issuer: "UPN \"Veteran\" Jakarta", year: "2025" },
];

/** Kutipan ditulis dalam bahasa aslinya, jadi tidak diterjemahkan. */
export const testimonials: { quote: string; from: Text }[] = [
  { quote: "Zacky adalah pengembang berbakat yang sangat teliti. Proyek SIMAD di LPDB-KUMKM diselesaikan dengan arsitektur bersih, ekstraksi PDF cepat, dan BAST yang sangat rapi.", from: { id: "Pembimbing, LPDB-KUMKM", en: "Supervisor, LPDB-KUMKM" } },
  { quote: "Desain UI/UX dan sistem POS yang dibuat oleh Zavilum sangat interaktif dan responsif. Pengalaman pengguna salon kami meningkat drastis!", from: { id: "Pemilik salon, pengguna GlowPOS", en: "Salon owner, GlowPOS user" } },
  { quote: "Kemampuan analisis BPMN dan penguasaan tech stack modern Zacky menjadikannya developer yang solutif baik di ranah frontend maupun backend.", from: { id: "Dosen Sistem Informasi, UPNVJ", en: "Information Systems lecturer, UPNVJ" } },
];
