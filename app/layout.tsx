import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ambulans Care - Layanan Ambulans dan Pengantaran Jenazah",
  description: "Layanan ambulans pasien, pengantaran jenazah, dan perlengkapan pemulasaraan. Melayani dengan cepat, aman, dan penuh kepedulian.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-white font-sans text-slate-800 antialiased">{children}</body>
    </html>
  );
}
