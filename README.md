# Ambulans Care

Website layanan ambulans dan perlengkapan jenazah. Spesifikasi lengkap: [docs/konsep-website.md](docs/konsep-website.md)

> Tarif, harga, dan angka dalam dokumen konsep masih simulasi. Ganti nomor WhatsApp di `lib/data.ts` sebelum dipakai.

## Stack

Next.js (App Router) + Tailwind CSS + TypeScript, memakai **static export**: hasil build adalah file statis, tanpa server Node.
Pesanan dikirim ke WhatsApp admin; belum ada backend atau database (tahap 2).

## Perintah

```bash
npm install
npm run dev     # pengembangan di http://localhost:3000
npm test        # tes kalkulator tarif
npm run build   # hasil statis di folder out/
```

Untuk GitHub Pages tanpa domain sendiri: `BASE_PATH=/ambulance npm run build`.
