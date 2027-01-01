export const BASE_PATH = "/portfolio";

/** Isi `null` berarti tautannya tidak ditampilkan. */
export const site = {
  name: "Zacky Farel Muhammad",
  email: "farelzacky2@gmail.com",
  /** Isi dengan `${BASE_PATH}/resume.pdf` kalau CV-nya sudah siap, tombolnya muncul sendiri. */
  resume: null as string | null,
  repository: "https://github.com/zackreal/portfolio",
  github: "https://github.com/zackreal" as string | null,
  linkedin: "https://www.linkedin.com/in/zacky-farel" as string | null,
  /** Format internasional tanpa tanda plus, sesuai aturan tautan wa.me. */
  whatsapp: "6281285459889",
  whatsappLabel: "+62 812-8545-9889",
  instagram: "https://instagram.com/zavilum" as string | null,
};

export const socialLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Instagram", href: site.instagram },
].filter((link): link is { label: string; href: string } => link.href !== null);

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body = "") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
