import type { Text } from "@/lib/content";
import type { ChangeKind } from "@/lib/order-flow";
import type { RiskLevel } from "@/lib/order-risk";

const REPO = "https://github.com/zackreal/SystemLacak/blob/main/";

export const caseText = {
  title: { id: "Kiriman saya sampai mana?", en: "Where is my shipment?" },
  lead: {
    id: "Itu pertanyaan pembeli di luar negeri setelah memesan satu kontainer briket arang. Bumi Charcoal menjawabnya untuk pembeli, admin, dan pemilik sekaligus, dari satu data yang sama.",
    en: "That is what an overseas buyer asks after ordering a container of charcoal briquettes. Bumi Charcoal answers it for the buyer, the admin, and the owner at once, from the same data.",
  },
  leadCode: {
    id: "Next.js App Router, Prisma, dan server action. Aturan bisnisnya dipisah ke fungsi murni yang punya tes, dan halaman ini menjalankan aturan yang sama di browser Anda.",
    en: "Next.js App Router, Prisma, and server actions. The business rules live in pure functions with tests, and this page runs the same rules in your browser.",
  },

  runTitle: { id: "Jalankan satu order", en: "Run one order" },
  runText: {
    id: "Majukan tahapnya, mundurkan jadwal kapalnya, atau coba lompat ke tahap mana pun. Lihat apa yang berubah untuk tiap orang, dan apa yang dicatat di database.",
    en: "Move it forward, delay the ship, or try jumping to any stage. Watch what changes for each person, and what the database records.",
  },
  sample: { id: "Order contoh BC-2026-001, Semarang ke Hamburg", en: "Sample order BC-2026-001, Semarang to Hamburg" },
  moveTo: { id: "Lanjut:", en: "Next:" },
  restart: { id: "Ulang dari awal", en: "Start over" },
  delay: { id: "Kapal mundur 2 hari", en: "Delay the ship 2 days" },
  tellBuyer: { id: "Kabari pembeli", en: "Tell the buyer" },
  reasonTitle: { id: "Butuh alasan", en: "A reason is required" },
  reasonSkip: { id: "Tahapnya dilompati. Kenapa?", en: "This skips a stage. Why?" },
  reasonBack: { id: "Order dimundurkan. Kenapa?", en: "This moves the order back. Why?" },
  reasonMistake: { id: "Salah pilih tahap", en: "Picked the wrong stage" },
  reasonSameDay: { id: "Selesai di hari yang sama", en: "Finished on the same day" },
  reasonRecheck: { id: "Perlu dicek ulang", en: "Needs to be checked again" },
  cancel: { id: "Batal", en: "Cancel" },

  buyer: { id: "Pembeli melihat", en: "The buyer sees" },
  admin: { id: "Admin melihat", en: "The admin sees" },
  owner: { id: "Pemilik melihat", en: "The owner sees" },
  stage: { id: "Tahap", en: "Stage" },
  of: { id: "dari", en: "of" },
  arrives: { id: "Perkiraan tiba", en: "Expected to arrive" },
  arrived: { id: "Sudah tiba di pelabuhan tujuan", en: "Arrived at the destination port" },
  buyerTold: { id: "Ada pemberitahuan baru.", en: "A new notification came in." },
  buyerNotTold: { id: "Perubahan terakhir tidak diberitahukan.", en: "The last change was not announced." },
  adminNext: { id: "Berikutnya", en: "Next" },
  adminDone: { id: "Tidak ada tahap lagi.", en: "No stages left." },
  adminHistory: { id: "perubahan tercatat", en: "changes on record" },
  adminHistoryOne: { id: "perubahan tercatat", en: "change on record" },
  ownerAlert: { id: "Diberi tahu soal koreksi dan alasannya.", en: "Notified about the correction and its reason." },
  lateBy: { id: "Mundur dari janji awal", en: "Behind the first promise by" },
  days: { id: "hari", en: "days" },
  nothingYet: { id: "Belum ada perubahan. Majukan ordernya dulu.", en: "No changes yet. Move the order first." },
  written: { id: "Ditulis dalam satu transaksi", en: "Written in one transaction" },
  rolledBack: { id: "Dibatalkan, tidak ada yang ditulis", en: "Rolled back, nothing written" },
  seeAction: { id: "Lihat quickUpdateOrderAction", en: "See quickUpdateOrderAction" },

  decisionsTitle: { id: "Keputusan di baliknya", en: "The decisions behind it" },
  seeFile: { id: "Lihat berkasnya", en: "See the file" },
  openTitle: { id: "Yang belum selesai", en: "What is still open" },
  endTitle: { id: "Mau lihat aplikasinya?", en: "Want to see the real thing?" },
  endText: { id: "Demonya memakai data contoh dan hanya tersimpan di browser Anda. Masuk sebagai pembeli, admin, atau pemilik tanpa mendaftar.", en: "The demo uses sample data that stays in your browser. Sign in as the buyer, the admin, or the owner without registering." },
  contact: { id: "Hubungi saya", en: "Contact me" },
} satisfies Record<string, Text>;

export const stageNames: Text[] = [
  { id: "Order dikonfirmasi", en: "Order confirmed" },
  { id: "Uang muka diterima", en: "Deposit received" },
  { id: "Cek kualitas", en: "Quality check" },
  { id: "Pengemasan", en: "Packing" },
  { id: "Muat ke kontainer", en: "Container stuffing" },
  { id: "Dokumen ekspor", en: "Export documents" },
  { id: "Masuk pelabuhan", en: "Loaded at port" },
  { id: "Naik kapal", en: "On board" },
  { id: "Di perjalanan", en: "In transit" },
  { id: "Tiba", en: "Arrived" },
];

export const riskNames: Record<RiskLevel, Text> = {
  green: { id: "Lancar", en: "On track" },
  yellow: { id: "Perlu dipantau", en: "Watch closely" },
  red: { id: "Perlu tindakan", en: "Needs action" },
};

export const kindNames: Record<ChangeKind, Text> = {
  next: { id: "Maju satu tahap", en: "Moved one stage" },
  stay: { id: "Jadwal diperbarui", en: "Schedule updated" },
  skip: { id: "Tahap dilompati", en: "Skipped ahead" },
  back: { id: "Dimundurkan", en: "Moved back" },
  correction: { id: "Dikoreksi setelah tiba", en: "Corrected after arrival" },
};

export const facts: { value: string; label: Text }[] = [
  { value: "3", label: { id: "sudut pandang: pembeli, admin, pemilik", en: "points of view: buyer, admin, owner" } },
  { value: "10", label: { id: "tahap dari order sampai tiba", en: "stages from order to arrival" } },
  { value: "13", label: { id: "tes otomatis menjaga aturan bisnisnya", en: "automated tests guard the business rules" } },
];

export interface Decision {
  title: Text;
  /** Alasannya untuk orang yang memakai. */
  why: Text;
  /** Cara kerjanya di kode. */
  how: Text;
  /** Potongan asli dari repo, dicek barisnya saat halaman ini dibuat. */
  code: string;
  file: string;
  url: string;
}

const decision = (file: string, rest: Omit<Decision, "file" | "url">): Decision => ({ ...rest, file, url: REPO + file });

export const decisions: Decision[] = [
  decision("lib/domain/risk.ts", {
    title: { id: "Keterlambatan selalu dihitung dari janji pertama", en: "Delays are always measured from the first promise" },
    why: {
      id: "Kalau jadwal kapal mundur sedikit demi sedikit, tiap perubahan terlihat kecil. Karena itu tanggal pertama disimpan dan tidak pernah diubah. Lewat 3 hari order jadi kuning, lewat 7 hari jadi merah, dan pemilik tidak perlu membandingkan tanggal sendiri.",
      en: "When a ship slips a little at a time, each change looks small. So the first date is kept and never edited. Past 3 days the order turns yellow, past 7 it turns red, and the owner never has to compare dates.",
    },
    how: {
      id: "etaInitial tidak pernah ditulis ulang, hanya etaCurrent. Risikonya dihitung fungsi murni tanpa database, jadi batas 3, 4, dan 8 hari bisa diuji langsung.",
      en: "etaInitial is never rewritten, only etaCurrent. Risk comes from a pure function with no database, so the 3, 4, and 8 day edges are tested directly.",
    },
    code: `const slip = etaSlipDays(input.etaInitial, input.etaCurrent);
let risk: RiskLevel = "green";
if (slip > RISK_THRESHOLDS.redDays) risk = "red";
else if (slip > RISK_THRESHOLDS.yellowDays) risk = "yellow";`,
  }),
  decision("app/actions/orders.ts", {
    title: { id: "Riwayat boleh dikoreksi, tapi tidak diam-diam", en: "History can be corrected, but not quietly" },
    why: {
      id: "Orang bisa salah menekan tahap. Sistemnya membolehkan perbaikan, tapi meminta alasan, mencatat siapa yang mengubah, dan memberi tahu pemilik kalau order dimundurkan.",
      en: "People do pick the wrong stage. The system allows a fix, but it asks for a reason, records who made the change, and tells the owner when an order moves back.",
    },
    how: {
      id: "Maju satu tahap bebas. Sisanya wajib punya alasan. Order, log, risiko, audit, dan notifikasi ditulis dalam satu transaksi, jadi tidak ada keadaan setengah jadi.",
      en: "One stage forward is free. Anything else needs a reason. The order, log, risk, audit, and notifications are written in one transaction, so there is no half-finished state.",
    },
    code: `const isBack = toSeq < fromSeq;
const isSkip = toSeq > fromSeq + 1;
const isCorrection = order.status === "arrived" && toSeq !== fromSeq;
if ((isBack || isSkip || isCorrection) && !reason) throw new Error("REASON_REQUIRED");`,
  }),
  decision("lib/domain/sequence.ts", {
    title: { id: "Nomor order tidak pernah kembar", en: "Two orders never share a number" },
    why: {
      id: "Nomor seperti BC-2026-001 dipakai di dokumen ekspor, jadi tidak boleh ada yang sama, walaupun dua admin menyimpan order di saat bersamaan.",
      en: "Numbers like BC-2026-001 end up on export documents, so they can never repeat, even when two admins save an order at the same moment.",
    },
    how: {
      id: "Mencari nomor terakhir lalu menambah satu bisa bentrok. Di sini nomornya diambil dari tabel Counter dengan increment atomik di dalam transaksi.",
      en: "Reading the last number and adding one can collide. Here the number comes from a Counter table with an atomic increment inside the transaction.",
    },
    code: `const row = await tx.counter.update({ where: { key }, data: { value: { increment: 1 } } });
return formatSequence(key, row.value);`,
  }),
  decision("app/api/client/orders/[orderId]/documents/[documentId]/route.ts", {
    title: { id: "Dokumen pembeli hanya untuk pembeli itu", en: "A buyer only reaches their own documents" },
    why: {
      id: "Dokumen ekspor berisi harga dan data perusahaan. Pembeli hanya bisa membuka dokumen dari ordernya sendiri, dan hanya yang memang ditandai boleh dilihat.",
      en: "Export documents contain prices and company details. Buyers can only open files from their own orders, and only the ones marked for them.",
    },
    how: {
      id: "Syarat kepemilikan masuk ke query, bukan diperiksa setelahnya. Dokumen milik orang lain hasilnya sama dengan dokumen yang tidak ada: 404.",
      en: "Ownership is part of the query, not a check afterwards. Someone else's document looks exactly like one that does not exist: a 404.",
    },
    code: `...(user.role === "client"
  ? {
      visibility: "client",
      order: { clientId: user.id },
    }
  : {}),`,
  }),
  decision("scripts/build-demo.mjs", {
    title: { id: "Bisa dicoba tanpa mendaftar", en: "Anyone can try it without an account" },
    why: {
      id: "Aplikasi aslinya butuh server dan akun. Supaya siapa pun bisa mencobanya, ada versi demo dengan tampilan yang sama persis dan data contoh.",
      en: "The real app needs a server and accounts. So that anyone can try it, there is a demo version with the very same screens and sample data.",
    },
    how: {
      id: "Demonya bukan salinan terpisah. Skrip build memakai komponen asli dan hanya mengganti lapisan servernya dengan localStorage, lalu GitHub Actions menerbitkannya di setiap push.",
      en: "The demo is not a separate copy. A build script takes the real components and swaps only the server layer for localStorage, and GitHub Actions publishes it on every push.",
    },
    code: `const copy = (rel) => cpSync(path.join(root, rel), path.join(out, rel), { recursive: true });
["components", "public", "lib/domain", "lib/format.ts", "lib/company.ts", "postcss.config.mjs"].forEach(copy);`,
  }),
];

export const openPoints: Text[] = [
  {
    id: "Batas 3 dan 7 hari masih usulan, dan di kode ditandai [TBC]. Angkanya perlu disepakati dengan orang yang menjalankan ekspornya.",
    en: "The 3 and 7 day limits are still a proposal, marked [TBC] in the code. They need to be agreed with the people who run the exports.",
  },
  {
    id: "13 unit test menjaga aturan bisnisnya. Server action dan tampilannya belum punya tes.",
    en: "13 unit tests guard the business rules. The server actions and the screens have no tests yet.",
  },
];
