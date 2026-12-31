import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { PREFERENCE_SCRIPT } from "@/lib/preference-script";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const title = "Zacky Farel Muhammad, developer web";
const description =
  "Mahasiswa Sistem Informasi UPN \"Veteran\" Jakarta dan developer web. Lihat proyek Bumi Charcoal, CleanKilo, YieldPulse, dan JurusanKu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zackreal.github.io/portfolio/"),
  title: { default: title, template: "%s | Zacky Farel" },
  description,
  openGraph: { type: "website", locale: "id_ID", title, description, images: [{ url: "https://zackreal.github.io/portfolio/og.png", width: 1200, height: 630, alt: title }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={plusJakartaSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
