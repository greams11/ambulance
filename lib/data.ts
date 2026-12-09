// Semua angka di sini simulasi dari docs/konsep-website.md; owner harus menggantinya.
export const CONFIG = { nama: "Ambulans Care", wa: "6281234567890" }; // ganti dengan nomor WhatsApp admin (format 62...)

export const LAYANAN = {
  pasien: { ikon: "pulse", nama: "Ambulans antar jemput pasien", dasar: 350000, perKm: 5000, ket: "Penjemputan dan pengantaran pasien non-darurat, rujukan, dan kontrol kesehatan." },
  jenazah_dalam: { ikon: "home", nama: "Pengantaran jenazah dalam kota", dasar: 300000, perKm: 5000, ket: "Dari rumah sakit, rumah duka, atau rumah ke tempat pemakaman." },
  jenazah_luar: { ikon: "truck", nama: "Pengantaran jenazah luar kota", dasar: 500000, perKm: 6500, ket: "Pemulangan antarkota dan antarprovinsi dengan pengecekan dokumen perjalanan." },
  pemulasaraan: { ikon: "heart", nama: "Pemulasaraan jenazah", dasar: 0, perKm: 0, ket: "Pemandian, pengafanan, dan persiapan pemakaman sesuai kebutuhan keluarga." },
} as const;

export type LayananId = keyof typeof LAYANAN;

export const PRODUK = [
  { id: "kafan-l", nama: "Paket kain kafan laki-laki", harga: 250000 },
  { id: "kafan-p", nama: "Paket kain kafan perempuan", harga: 300000 },
  { id: "kafan-a", nama: "Paket kain kafan anak", harga: 150000 },
  { id: "peti-s", nama: "Peti jenazah standar", harga: 1500000 },
  { id: "peti-p", nama: "Peti jenazah premium", harga: 3500000 },
  { id: "kantong", nama: "Kantong jenazah", harga: 250000 },
  { id: "pemulasaraan", nama: "Paket perlengkapan pemulasaraan", harga: 450000 },
  { id: "lengkap", nama: "Paket perlengkapan jenazah lengkap", harga: 750000 },
];

export const PAKET = [
  { nama: "Paket Pengantaran", mulai: 500000, isi: ["Mobil jenazah dan pengemudi", "Penjemputan dan pengantaran ke tujuan"] },
  { nama: "Paket Pemulasaraan", mulai: 1250000, isi: ["Mobil jenazah dan pengemudi", "Kain kafan dan perlengkapan pemulasaraan", "Petugas pemandian dan pengafanan"] },
  { nama: "Paket Layanan Lengkap", mulai: 3500000, isi: ["Perlengkapan pemulasaraan lengkap", "Peti jenazah sesuai rincian paket", "Koordinasi administrasi dan pendampingan keluarga"] },
];

export const LANGKAH = [
  ["Isi formulir", "Pilih layanan, lokasi, dan lihat estimasi biaya langsung di layar."],
  ["Admin konfirmasi", "Admin memeriksa kebutuhan dan ketersediaan, lalu mengonfirmasi harga dan jadwal."],
  ["Setujui & bayar", "Pembayaran sesuai kesepakatan setelah Anda menyetujui rincian harga."],
  ["Armada berangkat", "Petugas dan armada ditugaskan, lalu serah terima dikonfirmasi."],
];

export const FAQ = [
  ["Apakah harus membuat akun?", "Tidak. Isi formulir pemesanan dan pesanan dikirim ke admin lewat WhatsApp."],
  ["Apakah estimasi biaya sudah final?", "Belum. Admin mengonfirmasi harga akhir, jadwal, dan ketersediaan armada."],
  ["Apakah layanan tersedia 24 jam?", "Tanyakan langsung ke admin untuk ketersediaan petugas dan armada saat ini."],
];

export const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const waLink = (teks?: string) =>
  `https://wa.me/${CONFIG.wa}${teks ? "?text=" + encodeURIComponent(teks) : ""}`;
