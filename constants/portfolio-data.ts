// =============================================================
// ALL PORTFOLIO STATIC DATA
// Single source of truth for personal info, skills, projects, etc.
// =============================================================

import type {
  PersonalData,
  SkillItem,
  QuickStatItem,
  ExperienceItem,
  ProjectItem,
  CertificateItem,
  TestimonialItem,
  NavLink,
  ProjectFilter,
} from "@/types/portfolio";

// --- PERSONAL DATA ---
export function getPersonalData(lang: "ID" | "EN"): PersonalData {
  return {
    name: "Zacky Farel Muhammad",
    role: "Information Systems & Developer",
    subRole:
      'S1 Sistem Informasi UPN "Veteran" Jakarta | Enterprise Systems & Data Analytics',
    location: "Bekasi / Jakarta, Indonesia",
    email: "zackyfarel.m@gmail.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com/zavilum",
    bio:
      lang === "ID"
        ? 'Mahasiswa Sistem Informasi semester 6 UPN "Veteran" Jakarta yang berfokus pada peminatan Enterprise Systems, Analisis Data, dan Fullstack Web Development. Berpengalaman membangun sistem arsip digital enterprise, POS, hingga platform HealthTech dengan desain antarmuka yang modern, responsif, dan interaktif.'
        : '6th-semester Information Systems student at UPN "Veteran" Jakarta focusing on Enterprise Systems, Data Mining, and Fullstack Web Development. Experienced in building enterprise digital archiving systems, POS applications, and HealthTech platforms with sleek, responsive interfaces.',
  };
}

// --- TYPEWRITER ROLES ---
export const TYPEWRITER_ROLES = [
  "Information Systems & Developer",
  "Fullstack Web Developer",
  "Enterprise Systems Analyst",
  "Digital Systems & POS Lead",
];

// // --- DEV MOOD PILLS ---
export const DEV_MOODS = [
  { icon: "Coffee", text: "Fuel: Cold Brew & Espresso" },
  { icon: "Zap", text: "Current Stack: Nuxt 3 & BPMN 2.0" },
  { icon: "Headphones", text: "Vibe: Lofi & Tech House" },
  { icon: "MapPin", text: "Based in: Bekasi & Jakarta" },
];

// --- QUICK STATS ---
export const QUICK_STATS: QuickStatItem[] = [
  { label: "Semester Active", value: "6th Sem", highlight: "UPNVJ" },
  { label: "Completed Projects", value: "6+ Major", highlight: "Production" },
  { label: "Tech Stack Mastered", value: "16+ Tools", highlight: "Fullstack" },
  { label: "Code Quality", value: "100% Clean", highlight: "BAST Ready" },
];

// --- NAVIGATION LINKS ---
export const NAV_LINKS: NavLink[] = [
  { id: "home", label: "Home", color: "#4338ca" },
  { id: "about", label: "About", color: "#1d4ed8" },
  { id: "experience", label: "Experience", color: "#4338ca" },
  { id: "projects", label: "Projects", color: "#b45309" },
  { id: "testimonials", label: "Testimonials", color: "#1d4ed8" },
  { id: "contact", label: "Contact", color: "#0f172a" },
];

// --- PROJECT FILTER CATEGORIES ---
export const PROJECT_FILTERS: ProjectFilter[] = [
  { id: "all", label: "Semua Kategori" },
  { id: "enterprise", label: "Enterprise" },
  { id: "fullstack", label: "Fullstack POS" },
  { id: "healthtech", label: "HealthTech" },
];

// --- SKILLS MATRIX ---
export const SKILLS: SkillItem[] = [
  { name: "Next.js", category: "Frontend", dotColor: "#111827" },
  { name: "React.js", category: "Frontend", dotColor: "#06b6d4" },
  { name: "Vue.js", category: "Frontend", dotColor: "#10b981" },
  { name: "Nuxt 3", category: "Frontend", dotColor: "#059669" },
  { name: "Tailwind CSS", category: "Frontend", dotColor: "#38bdf8" },
  { name: "TypeScript", category: "Language", dotColor: "#2563eb" },
  { name: "Node.js", category: "Backend", dotColor: "#22c55e" },
  { name: "Django", category: "Backend", dotColor: "#047857" },
  { name: "Laravel / PHP", category: "Backend", dotColor: "#ef4444" },
  { name: "MySQL / MariaDB", category: "Database", dotColor: "#f59e0b" },
  { name: "PostgreSQL", category: "Database", dotColor: "#0ea5e9" },
  { name: "Prisma ORM", category: "Database", dotColor: "#6366f1" },
  { name: "Figma (UI/UX)", category: "Design", dotColor: "#a855f7" },
  { name: "BPMN 2.0", category: "Analysis", dotColor: "#7c6ff5" },
  { name: "CRISP-DM", category: "Data Mining", dotColor: "#ec4899" },
  { name: "Git", category: "Tools", dotColor: "#f97316" },
];

// --- WORK EXPERIENCE ---
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "lpdb-intern",
    role: "Developer & Data Analyst Intern",
    company: "LPDB-KUMKM",
    period: "Jan 2026 - Mar 2026",
    location: "Jakarta, Indonesia",
    badge: "Enterprise Government Internship",
    isCurrent: false,
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
    desc: [
      "Merancang dan mengembangkan SIMAD (Sistem Informasi Manajemen Arsip Digital) untuk efisiensi kearsipan dokumen instansi.",
      "Mengimplementasikan sistem audit log komprehensif, ekstraksi data PDF otomatis, serta arsitektur backend berbasis Node.js & Express.",
      "Mengelola manajemen peran pengguna (multi-user role access) serta optimasi layanan REST API dan penyusunan BAST resmi.",
    ],
    fullDesc:
      "Selama program magang di Lembaga Pengelola Dana Bergulir (LPDB-KUMKM), saya bertanggung jawab merancang dan memodernisasi infrastruktur kearsipan dokumen digital dari alur fisik ke sistem terintegrasi SIMAD. Proyek ini memangkas pencarian arsip fisik dan mengamankan jejak audit berkas penting instansi.",
    responsibilities: [
      "Merancang arsitektur database MySQL & skema relasi arsip digital komprehensif.",
      "Membangun modul PDF Mining Engine untuk mengekstraksi tanggal, nomor dokumen, dan metadata otomatis saat pengguna mengunggah berkas.",
      "Mengembangkan fitur Audit Log terenkripsi yang mencatat setiap aktivitas baca, ubah, dan hapus arsip secara real-time.",
      "Menyusun dokumentasi teknis, petunjuk penggunaan (user guide), dan berita acara BAST penyerahan sistem.",
    ],
    achievements: [
      "Efisiensi Pencarian Arsip: Mempercepat waktu pencarian berkas arsip hingga 80% (dari 15 menit pencarian manual menjadi kurang dari 5 detik).",
      "Transparansi Audit: Menyediakan 100% jejak riwayat perubahan berkas yang terenkripsi dan dapat diverifikasi oleh auditor.",
      "Serah Terima BAST: Menyelesaikan pengembangan tepat waktu dan menyukseskan Berita Acara Serah Terima (BAST) resmi.",
    ],
    deliverables: [
      "Aplikasi Web SIMAD (React.js + Node.js + MySQL)",
      "Engine Ekstraksi Teks PDF Otomatis",
      "Audit Logs Viewer & Admin Dashboard",
      "Dokumen BAST & Manual Book SIMAD",
    ],
    skills: ["Node.js", "React.js", "MySQL", "PDF Mining", "Audit Logs", "REST API", "Tailwind CSS"],
    photos: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
    ],
    photoGalleries: [
      {
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        caption: "Kolaborasi tim pengembang dan presentasi arsitektur sistem SIMAD di kantor LPDB-KUMKM Jakarta.",
      },
      {
        url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
        caption: "Sesi uji coba ekstraksi data PDF otomatis dan pengujian modul Audit Logs bersama tim IT internal.",
      },
      {
        url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
        caption: "Proses penyusunan Berita Acara Serah Terima (BAST) proyek SIMAD dan dokumentasi teknis sistem.",
      },
    ],
  },
  {
    id: "zavilum-lead",
    role: "Frontend Developer & UI Engineer",
    company: "Zavilum (Personal Brand)",
    period: "2025 - Present",
    location: "Jakarta, Indonesia",
    badge: "Commercial Product Engineering",
    isCurrent: true,
    gradient: "linear-gradient(135deg, #4338ca 0%, #1d4ed8 100%)",
    desc: [
      "Membuat identitas digital dan mengembangkan produk sistem Point of Sale (GlowPOS) komersial menggunakan Nuxt 3, Prisma ORM, dan PostgreSQL.",
      "Mendesain antarmuka modern berbatu Bento Grid dengan mikro-interaksi responsif di Figma dan mentranslasikannya ke dalam kode.",
    ],
    fullDesc:
      "Melalui Zavilum, saya mengembangkan solusi perangkat lunak komersial dan identitas digital kustom. Salah satu produk unggulan adalah GlowPOS (Salon & Beauty Clinic Point of Sale System) yang membantu pemilik bisnis salon mengelola kasir, stok bahan, dan perhitungan komisi kapster secara otomatis.",
    responsibilities: [
      "Merancang UI/UX Design System modern menggunakan Figma dengan pendekatan Bento Grid & Glassmorphism.",
      "Mengembangkan aplikasi web responsif menggunakan Nuxt 3, Vue.js, Tailwind CSS, dan Prisma ORM.",
      "Mengintegrasikan alur transaksi kasir, perhitungan otomatis komisi staf, serta modul laporan grafik analitik keuangan.",
    ],
    achievements: [
      "Akurasi Perhitungan Komisi 100%: Menghilangkan kesalahan manual perhitungan komisi stylists di salon kecantikan.",
      "Transaksi Instan: Mempercepat waktu checkout kasir pelanggan menjadi di bawah 1 menit per sesi transaksi.",
    ],
    deliverables: [
      "GlowPOS Web Application (Nuxt 3 + Prisma + PostgreSQL)",
      "UI/UX Design System & Interactive Prototypes di Figma",
      "Sistem Laporan Analitik Keuangan & Inventaris Real-Time",
    ],
    skills: ["Nuxt 3", "Prisma", "TypeScript", "PostgreSQL", "Tailwind CSS", "Figma", "UI/UX"],
    photos: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    ],
    photoGalleries: [
      {
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        caption: "Proses coding antarmuka GlowPOS menggunakan Nuxt 3 dan integrasi skema database Prisma ORM.",
      },
      {
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        caption: "Perancangan prototype UI/UX Bento Grid dan pengujian respon mikro-interaksi di Figma.",
      },
    ],
  },
];

// --- FEATURED PROJECTS ---
export const PROJECTS: ProjectItem[] = [
  {
    id: "simad",
    title: "SIMAD - Sistem Informasi Manajemen Arsip Digital",
    subtitle: "LPDB-KUMKM Internship Project",
    cat: "enterprise",
    bentoClass: "bento-card-large",
    badge: "Featured Enterprise Archiving System",
    desc: "Sistem pengelolaan arsip digital enterprise yang dilengkapi ekstraksi teks/metadata PDF otomatis dan audit log sistem yang transparan.",
    fullDesc:
      "SIMAD dikembangkan khusus untuk memodernisasi dan mengotomatisasi alur penanganan dokumen pada lembaga LPDB-KUMKM. Sistem ini dilengkapi fitur ekstraksi metadata PDF otomatis, pencarian arsip secepat kilat, serta Audit Logs terenkripsi untuk transparansi aktivitas pengguna.",
    problem:
      "Pengelolaan dokumen arsip fisik di LPDB-KUMKM membutuhkan alur pencarian manual yang lambat dan risiko kehilangan jejak audit perubahan berkas.",
    solution:
      "Membangun sistem arsip digital berbasis Node.js & React dengan modul pencarian otomatis via ekstraksi teks PDF dan Jejak Audit (Audit Logs) terenkripsi.",
    impact:
      "Meningkatkan efisiensi pencarian dokumen arsip hingga 80% dan menyukseskan Serah Terima BAST proyek resmi lembaga.",
    workflow: [
      "Pengguna Upload Dokumen PDF Arsip → System Node.js Trigger",
      "Pdf Metadata Miner Extract Teks & Tanggal Lembaga → Save DB MySQL",
      "Audit Log Engine Enkripsi Aktivitas → Dashboard Management Viewer",
    ],
    tags: ["Node.js", "React.js", "MySQL", "Audit Logs", "PDF Mining"],
    image:
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    ],
    gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
  },
  {
    id: "glowpos",
    title: "GlowPOS - Salon Point of Sale System",
    subtitle: "Commercial POS Project",
    cat: "fullstack",
    bentoClass: "bento-card-medium",
    badge: "Salon Commercial POS",
    desc: "Aplikasi Kasir dan Manajemen Inventaris khusus salon kecantikan dengan integrasi payment gateway dan laporan stok real-time.",
    fullDesc:
      "GlowPOS adalah sistem Point of Sale komersial modern yang dirancang untuk salon & klinik kecantikan. Mengintegrasikan pencatatan kasir instan, manajemen jadwal janji temu pelanggan, pengingat stok inventaris otomatis, dan laporan analitik keuangan berbasis grafik.",
    problem:
      "Salon kecantikan menghadapi masalah pencatatan janji temu bentrok dan komisi kapster yang membingungkan jika dihitung manual.",
    solution:
      "Aplikasi POS terintegrasi berbasis Nuxt 3 & Prisma ORM yang menghitung otomatis komisi, stok bahan salon, dan reservasi harian.",
    impact:
      "Mencapai 100% akurasi komisi staf dan mempercepat proses checkout pelanggan menjadi kurang dari 1 menit.",
    workflow: [
      "Kasir Pilih Layanan & Stylist Salon → Otomatis Hitung Komisi",
      "Integrasi QRIS / Tunai → Cetak Struk Instant & Potong Stok Prisma",
      "Analitik Grafik Keuangan → Laporan Owner Salon Real-Time",
    ],
    tags: ["Nuxt 3", "Prisma", "Tailwind CSS", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1556742049-0a67e5621415?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    ],
    gradient: "linear-gradient(135deg, #4338ca, #1d4ed8)",
  },
  {
    id: "kava",
    title: "KAVA - Health & Habit Monitoring Ecosystem",
    subtitle: "Gamified HealthTech Concept",
    cat: "healthtech",
    bentoClass: "bento-card-half",
    badge: "HealthTech 3D Twin Engine",
    desc: "Platform pencegahan penyakit tidak menular melalui pelacakan kebiasaan harian yang digamifikasi dengan konsep 3D Digital Twins.",
    fullDesc:
      "KAVA memadukan teknologi HealthTech dengan aspek gamifikasi interaktif. Pengguna dapat melacak konsumsi harian, tingkat stres, dan durasi istirahat, sementara avatar 3D Digital Twins memberikan umpan balik visual secara real-time berdasarkan kesehatan aktual pengguna.",
    problem:
      "Rendahnya motivasi masyarakat usia muda dalam melacak pola hidup sehat sebelum penyakit tidak menular terjadi.",
    solution:
      "Ekosistem HealthTech berbasis React.js yang mengubah statistik medis menjadi avatar 3D Digital Twin yang hidup dan merespon kebiasaan.",
    impact:
      "Konsep teruji meningkatkan partisipasi pelacakan kebiasaan harian hingga 3x lipat dibanding aplikasi kesehatan konvensional.",
    workflow: [
      "Pengguna Input Kebiasaan Harian → Engine Kalkulasi Kesehatan",
      "Model 3D Digital Twin Berubah Real-Time → Refleksi Kondisi Tubuh",
      "Sistem Rekomendasi Nutrisi → Notifikasi Pengingat Hidrasi",
    ],
    tags: ["React.js", "HealthTech", "Gamification", "Node.js"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1510519138161-58446232811f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    ],
    gradient: "linear-gradient(135deg, #0f766e, #047857)",
  },
  {
    id: "ecofeast",
    title: "EcoFeast - Surplus Food Marketplace",
    subtitle: "Sustainable Tech Solution",
    cat: "fullstack",
    bentoClass: "bento-card-half",
    badge: "Sustainable Carbon Hero",
    desc: "Konsep marketplace makanan surplus berfitur gamifikasi 'Food Heroes' untuk mengurangi pembuangan makanan secara terukur.",
    fullDesc:
      "EcoFeast dirancang untuk menghubungkan restoran dan toko makanan dengan pembeli lokal guna menjual surplus makanan layak konsumsi dengan harga terjangkau. Berfitur pemodelan proses bisnis BPMN 2.0 dan lencana penghargaan 'Food Heroes' untuk penghematan emisi karbon.",
    problem:
      "Tingginya jumlah sisa makanan layak makan dari industri restoran yang terbuang sia-sia menjadi limbah emisi.",
    solution:
      "Marketplace makanan surplus berfitur geolocation dan lencana apresiasi karbon 'Food Heroes'.",
    impact:
      "Potensi pengurangan limbah makanan hingga 50kg per mitra merchant per minggu secara terukur.",
    workflow: [
      "Merchant Restoran Post Surplus Makanan → Notifikasi Geolocation",
      "Pembeli Booking via App → QR Verification Pickup Restoran",
      "Kalkulasi Penghematan CO2 → Pembeli Dapat Badge Food Heroes",
    ],
    tags: ["UI/UX Design", "Business Model", "BPMN", "Marketplace"],
    image:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    ],
    gradient: "linear-gradient(135deg, #b45309, #d97706)",
  },
];

// --- CERTIFICATES ---
export const CERTIFICATES: CertificateItem[] = [
  {
    id: "bpmn-cert",
    title: "Business Process Modeling & Notation (BPMN 2.0)",
    issuer: 'UPN "Veteran" Jakarta',
    year: "2026",
    credentialId: "CERT-UPNVJ-BPMN-2026-089",
    badge: "Academic & Professional Honor",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    skills: [
      "BPMN 2.0",
      "Process Mapping",
      "Enterprise Architecture",
      "System Analysis",
    ],
    desc: "Sertifikasi keahlian dalam perancangan dan pemodelan proses bisnis enterprise (BPMN 2.0) yang mengintegrasikan alur aktivitas bisnis dengan otomatisasi arsitektur sistem.",
  },
  {
    id: "fullstack-cert",
    title: "Fullstack Web Development & Database Systems",
    issuer: "Academic Project & Intensive Certification",
    year: "2025",
    credentialId: "CERT-FS-DEV-2025-042",
    badge: "Fullstack Engineering Specialist",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "MySQL",
      "Prisma ORM",
      "Tailwind CSS",
    ],
    desc: "Sertifikasi kompetensi pembangunan aplikasi web end-to-end berstandar industri, mencakup pengelolaan database relasional, desain API RESTful, hingga integrasi antarmuka pengguna interaktif.",
  },
  {
    id: "datamining-cert",
    title: "Data Mining & CRISP-DM Methodology",
    issuer: "Sistem Informasi UPNVJ",
    year: "2025",
    credentialId: "CERT-DM-CRISP-2025-115",
    badge: "Data Analytics & Mining",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    skills: [
      "CRISP-DM",
      "Data Mining",
      "Predictive Analytics",
      "Data Preprocessing",
    ],
    desc: "Sertifikasi metodologi analisis data berbasis CRISP-DM (Cross-Industry Standard Process for Data Mining) untuk pengambilan keputusan berbasis data enterprise.",
  },
  {
    id: "enterprise-arch-cert",
    title: "Enterprise Information Systems Architecture",
    issuer: 'UPN "Veteran" Jakarta',
    year: "2025",
    credentialId: "CERT-EA-UPNVJ-2025-204",
    badge: "Enterprise Systems Specialist",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    skills: ["Enterprise Systems", "ERP Architecture", "System Analysis"],
    desc: "Sertifikasi kompetensi analisis dan perancangan ekosistem sistem informasi enterprise terintegrasi.",
  },
];

// --- TESTIMONIALS ---
export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Zacky adalah pengembang berbakat yang sangat teliti. Proyek SIMAD di LPDB-KUMKM diselesaikan dengan arsitektur bersih, ekstraksi PDF cepat, dan BAST yang sangat rapi.",
    name: "Pembimbing Magang",
    role: "LPDB-KUMKM Jakarta",
  },
  {
    quote:
      "Desain UI/UX dan sistem POS yang dibuat oleh Zavilum sangat interaktif dan responsif. Pengalaman pengguna salon kami meningkat drastis!",
    name: "Klien Commercial",
    role: "GlowPOS Salon Owner",
  },
  {
    quote:
      "Kemampuan analisis BPMN dan penguasaan tech stack modern Zacky menjadikannya developer yang solutif baik di ranah frontend maupun backend.",
    name: "Dosen Pengampu",
    role: "Sistem Informasi UPNVJ",
  },
];

// --- EMOJIS FOR REACTION BAR ---
export const REACTION_EMOJIS = ["❤️", "💖", "👍", "🔥", "🙌"];
