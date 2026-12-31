export const BASE_PATH = "/portfolio";

/** Isi `null` berarti tautannya tidak ditampilkan. */
export const site = {
  name: "Zacky Farel Muhammad",
  email: "zackyfarel.m@gmail.com",
  resume: `${BASE_PATH}/resume.pdf`,
  repository: "https://github.com/zackreal/portfolio",
  github: "https://github.com/zackreal" as string | null,
  linkedin: null as string | null,
  instagram: "https://instagram.com/zavilum" as string | null,
};

export const socialLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Instagram", href: site.instagram },
].filter((link): link is { label: string; href: string } => link.href !== null);

export function mailtoUrl(subject: string, body = "") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
