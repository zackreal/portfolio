import type { Metadata } from "next";
import { Damion, Plus_Jakarta_Sans } from "next/font/google";
import { PREFERENCE_SCRIPT } from "@/lib/preference-script";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const damion = Damion({ variable: "--font-signature", weight: "400", subsets: ["latin"] });

const title = "Zacky Farel Muhammad, web developer";
const description =
  "Frontend developer and Information Systems student at UPN \"Veteran\" Jakarta. See Bumi Charcoal, CleanKilo, YieldPulse, and JurusanKu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zackreal.github.io/portfolio/"),
  title: { default: title, template: "%s | Zacky Farel" },
  description,
  openGraph: { type: "website", locale: "en_US", title, description, images: [{ url: "https://zackreal.github.io/portfolio/og.png", width: 1200, height: 630, alt: title }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${damion.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
