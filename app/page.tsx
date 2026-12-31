import { existsSync } from "node:fs";
import { join } from "node:path";
import Portfolio from "@/components/portfolio";
import { certificates } from "@/lib/content";
import { BASE_PATH } from "@/lib/site";

/** Mencari gambar di folder public saat build. Kalau belum ada, halaman menampilkan tempat kosongnya. */
function findImage(path: string) {
  const extension = ["webp", "jpg", "jpeg", "png"].find((ext) => existsSync(join(process.cwd(), "public", `${path}.${ext}`)));
  return extension ? `${BASE_PATH}/${path}.${extension}` : null;
}

export default function Page() {
  return (
    <Portfolio
      photo={findImage("foto/zacky")}
      certificateImages={certificates.map((certificate) => findImage(`sertifikat/${certificate.id}`))}
    />
  );
}
