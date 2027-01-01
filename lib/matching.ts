/**
 * Pencocokan jurusan (Profile Matching) dari js/profileMatching.js di repo spk-jurusanku.
 * Versi di sini memakai jalur SMA IPA dan tanpa bonus minat khusus dari kuesioner.
 */

type Group = "saintek" | "soshum";

/** Nama, rumpun, target C1 sampai C6, lalu jenisnya: C untuk kemampuan inti, s untuk pendukung. */
const PROGRAMMES: [name: string, group: Group, targets: string, kinds: string][] = [
  ["S1 Teknik Informatika", "saintek", "543543", "CssCss"],
  ["S1 Sistem Informasi", "saintek", "443444", "CssCss"],
  ["S1 Teknik Sipil", "saintek", "543433", "CssCss"],
  ["S1 Teknik Elektro", "saintek", "543532", "CssCss"],
  ["S1 Teknik Mesin", "saintek", "533532", "CssCss"],
  ["S1 Teknik Kimia", "saintek", "543433", "CssCss"],
  ["S1 Kedokteran Umum", "saintek", "554435", "CssCss"],
  ["S1 Farmasi", "saintek", "443434", "CssCss"],
  ["S1 Biologi", "saintek", "333433", "CssCss"],
  ["S1 Kimia", "saintek", "433432", "CssCss"],
  ["S1 Fisika", "saintek", "543532", "CssCss"],
  ["S1 Statistika", "saintek", "543533", "CssCss"],
  ["S1 Matematika", "saintek", "543523", "CssCss"],
  ["S1 Perencanaan Wilayah & Kota", "saintek", "444444", "ssCsCs"],
  ["S1 Arsitektur", "saintek", "443454", "CsssCs"],
  ["S1 Agroteknologi / Pertanian", "saintek", "333333", "CssCss"],
  ["S1 Ilmu Keperawatan", "saintek", "334335", "ssCssC"],
  ["S1 Gizi / Ilmu Gizi", "saintek", "434434", "CssCss"],
  ["S1 Teknik Lingkungan", "saintek", "443433", "CssCss"],
  ["S1 Teknik Industri", "saintek", "443444", "CssCss"],
  ["S1 Manajemen", "soshum", "454435", "CssssC"],
  ["S1 Akuntansi", "soshum", "444424", "CssCss"],
  ["S1 Ilmu Ekonomi", "soshum", "444434", "CssCss"],
  ["S1 Ilmu Hukum", "soshum", "345435", "ssCCsC"],
  ["S1 Psikologi", "soshum", "345445", "ssCCss"],
  ["S1 Ilmu Komunikasi", "soshum", "245345", "ssCssC"],
  ["S1 Hubungan Internasional", "soshum", "354435", "sCsssC"],
  ["S1 PGSD / Pendidikan Dasar", "soshum", "334345", "ssCssC"],
  ["S1 Sosiologi", "soshum", "235335", "ssCssC"],
  ["S1 Geografi", "soshum", "334433", "CssCss"],
  ["S1 Administrasi Bisnis", "soshum", "345335", "ssCssC"],
  ["S1 Sastra Inggris", "soshum", "254345", "sCsssC"],
  ["S1 Filsafat", "soshum", "245534", "ssCCss"],
  ["S1 Sejarah", "soshum", "235335", "ssCssC"],
  ["S1 Desain Komunikasi Visual", "soshum", "244354", "ssCsCs"],
  ["D3 Teknik Informatika", "saintek", "433433", "CssCss"],
  ["D3 Sistem Informasi", "saintek", "333334", "CssCss"],
  ["D3 Teknik Komputer", "saintek", "433433", "CssCss"],
  ["D3 Teknik Elektronika", "saintek", "433442", "CssCss"],
  ["D3 Farmasi (Vokasi)", "saintek", "333333", "CssCss"],
  ["D3 Kebidanan (Vokasi)", "saintek", "334334", "ssCssC"],
  ["D3 Analis Kesehatan/Lab", "saintek", "334334", "ssCssC"],
  ["D3 Akuntansi (Vokasi)", "soshum", "433423", "CssCss"],
  ["D3 Manajemen Bisnis", "soshum", "334335", "ssCssC"],
  ["D3 Pemasaran (Marketing)", "soshum", "234235", "ssCssC"],
  ["D3 Perhotelan / Pariwisata", "soshum", "244245", "ssCssC"],
  ["D3 Administrasi Perkantoran", "soshum", "235235", "ssCssC"],
  ["S1 Teknik Konstruksi & Bangunan", "saintek", "433452", "CssCss"],
  ["D3 Multimedia / Desain Grafis", "soshum", "233354", "ssCsCs"],
  ["D3 Logistik & Bisnis Internasional", "soshum", "343335", "sCsssC"],
  ["S1 Ekonomi Digital / E-Business", "soshum", "444444", "ssCCss"],
  ["S1 Kedokteran Gigi", "saintek", "444454", "CssCss"],
  ["S1 Teknologi Pangan", "saintek", "433433", "CssCss"],
  ["S1 Antropologi", "soshum", "235345", "ssCssC"],
  ["S1 Ilmu Politik", "soshum", "235335", "ssCssC"],
  ["D3 Keuangan & Perbankan", "soshum", "433424", "CssCss"],
  ["S1 Seni Kriya / Desain Produk", "soshum", "234254", "ssCsCs"],
];

export const PROGRAMME_COUNT = PROGRAMMES.length;

/** Nilai siswa 1 sampai 5: matematika, Inggris, Indonesia, logika, kreativitas, komunikasi. */
export type Student = [number, number, number, number, number, number];

const WEIGHTS: Record<number, number> = { 0: 5, 1: 4.5, [-1]: 4, 2: 3.5, [-2]: 3, 3: 2.5, [-3]: 2, 4: 1.5, [-4]: 1 };

const average = (values: number[]) => (values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length);

/** Nilai satu aspek: 60% kemampuan inti, 40% pendukung. */
function aspectScore(criteria: { weight: number; isCore: boolean }[]) {
  const pick = (isCore: boolean) => average(criteria.filter((item) => item.isCore === isCore).map((item) => item.weight));
  return 0.6 * pick(true) + 0.4 * pick(false);
}

export function rankProgrammes(student: Student) {
  return PROGRAMMES.map(([name, group, targets, kinds]) => {
    const criteria = student.map((value, index) => ({ weight: WEIGHTS[value - Number(targets[index])], isCore: kinds[index] === "C" }));
    // Kriteria ketujuh: kecocokan jalur SMA IPA dengan rumpun jurusannya, targetnya 5.
    const track = { weight: WEIGHTS[(group === "saintek" ? 5 : 4) - 5], isCore: true };
    const score = 0.5 * aspectScore([...criteria.slice(0, 3), track]) + 0.5 * aspectScore(criteria.slice(3));
    return { name, score };
  }).sort((a, b) => b.score - a.score);
}
