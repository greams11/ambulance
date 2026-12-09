import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  title: "Ambulans Care - Layanan Ambulans dan Pengantaran Jenazah",
  description: "Layanan ambulans pasien, pengantaran jenazah, dan perlengkapan pemulasaraan. Melayani dengan cepat, aman, dan penuh kepedulian.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="bg-white font-sans text-slate-700 antialiased">{children}</body>
    </html>
  );
}
