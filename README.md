# Portofolio Zacky Farel Muhammad

Situs: https://zackreal.github.io/portfolio/

Dibuat dengan Next.js (static export), TypeScript, Tailwind CSS, Three.js, dan Framer Motion. Tersedia dalam Bahasa Indonesia dan Inggris.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000/portfolio

## Mengubah isi

- `lib/site.ts`: email, tautan profil, dan CV
- `lib/content.ts`: proyek, pengalaman, alat, sertifikat, dan kutipan
- `public/foto/zacky.jpg`: foto diri di bagian Tentang saya, posisi tegak
- `public/sertifikat`: foto sertifikat dengan nama `bpmn.jpg`, `fullstack.jpg`, `data-mining.jpg`, dan `enterprise.jpg`
- `public/proyek`: gambar proyek, `<id>-<urutan>.webp` (1440x900) dan `<id>-<urutan>-kecil.webp` (320x200)

### Menambah proyek

1. Tambahkan satu isian di `projects` pada `lib/content.ts`.
2. Taruh gambarnya di `public/proyek`.

Kipas kartu di halaman depan, kartu proyek, dan daftar teknologi ikut bertambah sendiri. Ikonnya dipilih dari `components/symbols.tsx`.

### Lainnya

- `lib/ui-text.ts`: teks tombol dan judul bagian
- `app/globals.css`: warna dan bentuk
