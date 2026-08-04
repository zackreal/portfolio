import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Zacky Farel Muhammad | Information Systems & Developer Portfolio",
  description: "Personal Portfolio of Zacky Farel Muhammad - Information Systems Student at UPN \"Veteran\" Jakarta, Enterprise Systems, Data Mining, and Fullstack Web Developer.",
  keywords: ["Zacky Farel Muhammad", "Portfolio", "Information Systems", "Fullstack Developer", "LPDB-KUMKM", "SIMAD", "UPNVJ"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="antialiased bg-[#F8F9FB] text-slate-800 selection:bg-purple-200">
        {children}
      </body>
    </html>
  );
}
