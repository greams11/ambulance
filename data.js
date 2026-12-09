// Semua angka di sini simulasi dari docs/konsep-website.md; owner harus menggantinya.
const CONFIG = { nama: "Ambulans Care", wa: "6281234567890" }; // ganti dengan nomor WhatsApp admin (format 62...)

const LAYANAN = {
  pasien: { nama: "Ambulans antar jemput pasien", dasar: 350000, perKm: 5000 },
  jenazah_dalam: { nama: "Pengantaran jenazah dalam kota", dasar: 300000, perKm: 5000 },
  jenazah_luar: { nama: "Pengantaran jenazah luar kota", dasar: 500000, perKm: 6500 },
  pemulasaraan: { nama: "Pemulasaraan jenazah", dasar: 0, perKm: 0 },
};

const PRODUK = [
  { id: "kafan-l", nama: "Paket kain kafan laki-laki", harga: 250000 },
  { id: "kafan-p", nama: "Paket kain kafan perempuan", harga: 300000 },
  { id: "kafan-a", nama: "Paket kain kafan anak", harga: 150000 },
  { id: "peti-s", nama: "Peti jenazah standar", harga: 1500000 },
  { id: "peti-p", nama: "Peti jenazah premium", harga: 3500000 },
  { id: "kantong", nama: "Kantong jenazah", harga: 250000 },
  { id: "pemulasaraan", nama: "Paket perlengkapan pemulasaraan", harga: 450000 },
  { id: "lengkap", nama: "Paket perlengkapan jenazah lengkap", harga: 750000 },
];

const PAKET = [
  { nama: "Paket Pengantaran", mulai: 500000, isi: ["Mobil jenazah dan pengemudi", "Penjemputan dan pengantaran ke tujuan"] },
  { nama: "Paket Pemulasaraan", mulai: 1250000, isi: ["Mobil jenazah dan pengemudi", "Kain kafan dan perlengkapan pemulasaraan", "Petugas pemandian dan pengafanan"] },
  { nama: "Paket Layanan Lengkap", mulai: 3500000, isi: ["Perlengkapan pemulasaraan lengkap", "Peti jenazah sesuai rincian paket", "Koordinasi administrasi dan pendampingan keluarga"] },
];
