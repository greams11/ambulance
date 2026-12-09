# Konsep Website Layanan Ambulans dan Perlengkapan Jenazah

**Nama sementara:** Ambulans Care  
**Jenis sistem:** Integrated Ambulance & Funeral Management System  
**Dokumen:** Konsep bisnis, desain, fitur, dan spesifikasi awal pengembangan website

Website ini dirancang sebagai platform layanan transportasi pasien, pengantaran jenazah, serta penyediaan perlengkapan pemulasaraan dan pemakaman jenazah. Seluruh layanan tersedia dalam satu website sehingga pelanggan dapat memperoleh informasi, memesan layanan, membeli produk, membayar, dan memantau pesanan secara terpusat.

Konsep website menggabungkan Company Profile, Online Booking, E-Commerce, Customer Tracking, dan Management Dashboard. Website tidak hanya berfungsi sebagai media promosi, tetapi juga sebagai sistem operasional untuk mengelola pemesanan, armada, pengemudi, pelanggan, produk, pembayaran, dan laporan keuangan.

> Catatan: Nama brand, lokasi operasional, harga, paket, jam layanan, armada, dan angka keuangan dalam dokumen ini merupakan usulan atau simulasi, bukan data perusahaan maupun harga pasar yang terverifikasi. Seluruh fitur merupakan rancangan, bukan sistem yang sudah aktif.

## 1. Identitas dan Konsep Branding

| Aspek | Konsep |
|---|---|
| Nama website | Ambulans Care (nama sementara) |
| Jenis website | Healthcare & Funeral Services |
| Target pengguna | Masyarakat umum, keluarga pasien, rumah sakit, klinik, yayasan, dan instansi |
| Cakupan layanan | Dalam kota dan luar kota |
| Sistem pelayanan | Pemesanan langsung dan terjadwal |
| Jam operasional | Dirancang untuk pelayanan 24 jam apabila petugas dan armada tersedia |
| Konsep desain | Modern, profesional, humanis, dan terpercaya |
| Bahasa | Bahasa Indonesia |
| Tagline | Melayani dengan Cepat, Aman, dan Penuh Kepedulian |

## 2. Konsep Tampilan Website

### 2.1 Identitas visual

| Warna | Kode | Penggunaan |
|---|---|---|
| Navy | `#113B46` | Judul, navigasi, footer |
| Hijau medis | `#11786C` | Tombol utama dan aksen |
| Putih | `#FFFFFF` | Latar belakang |
| Hijau muda | `#EAF5F2` | Latar bagian layanan |
| Merah | `#D95353` | Bantuan darurat dan peringatan |

Gunakan tipografi yang mudah dibaca, ikon sederhana, kontras yang memadai, foto armada aktual, serta desain responsif untuk desktop, tablet, dan smartphone. Hindari penggunaan gambar jenazah atau pasien yang dapat mengganggu privasi dan kenyamanan keluarga.

### 2.2 Susunan halaman utama

1. Top bar berisi kontak dan informasi jam layanan aktual.
2. Header berisi logo, navigasi, tombol Pesan Sekarang, dan Hubungi Admin.
3. Hero section dengan judul "Layanan Ambulans dan Pengantaran Jenazah", deskripsi, foto armada, dan tombol pemesanan.
4. Form pemesanan cepat: jenis layanan, lokasi penjemputan, lokasi tujuan, dan estimasi biaya.
5. Kategori layanan ambulans pasien, mobil jenazah dalam kota, mobil jenazah luar kota, dan pemulasaraan.
6. Katalog produk kain kafan, peti, dan perlengkapan pemulasaraan.
7. Paket layanan, galeri armada, cakupan wilayah, keunggulan, testimoni, FAQ, dan kontak.
8. Footer berisi alamat kantor, kontak, tautan kebijakan privasi, syarat layanan, dan informasi perusahaan.

### 2.3 Wireframe halaman utama

```text
+------------------------------------------------------------------+
| Pusat Layanan Ambulans                  Kontak | Jam Operasional  |
+------------------------------------------------------------------+
| LOGO     Beranda | Layanan | Produk | Cek Tarif | Pesan Sekarang  |
+------------------------------------------------------------------+
| LAYANAN AMBULANS DAN PENGANTARAN JENAZAH                          |
| Melayani perjalanan pasien dan jenazah        [Foto Armada]      |
| [Pesan Ambulans] [Hubungi Admin]                                  |
+------------------------------------------------------------------+
| PEMESANAN CEPAT                                                  |
| [Jenis Layanan] [Lokasi Jemput] [Tujuan] [Cek Estimasi Biaya]      |
+------------------------------------------------------------------+
| LAYANAN KAMI                                                      |
| [Ambulans Pasien] [Jenazah Dalam Kota] [Jenazah Luar Kota]         |
| [Pemulasaraan]                                                   |
+------------------------------------------------------------------+
| PRODUK PERLENGKAPAN JENAZAH                                      |
| [Kain Kafan] [Peti Jenazah] [Paket Pemulasaraan]                   |
+------------------------------------------------------------------+
| Paket Layanan | Galeri Armada | Testimoni | FAQ | Kontak          |
+------------------------------------------------------------------+
| Footer: Profil | Kebijakan Privasi | Syarat Layanan | Kontak       |
+------------------------------------------------------------------+
```

## 3. Struktur Menu Website

```text
Beranda
├── Layanan
│   ├── Ambulans Antar Jemput Pasien
│   ├── Pengantaran Jenazah Dalam Kota
│   ├── Pengantaran Jenazah Luar Kota
│   └── Pemulasaraan Jenazah
├── Produk
│   ├── Kain Kafan
│   ├── Peti Jenazah
│   ├── Perlengkapan Pemulasaraan
│   ├── Kantong Jenazah
│   ├── Keranda
│   └── Paket Lengkap
├── Paket Layanan
├── Pemesanan
├── Cek Tarif
├── Cek Pesanan / Tracking
├── Galeri Armada
├── Kemitraan
├── Blog / Artikel
├── Tentang Kami
├── FAQ
├── Kontak
├── Keranjang dan Checkout
└── Akun Pelanggan (opsional)
```

## 4. Jenis Layanan Utama

### 4.1 Ambulans antar jemput pasien

- Penjemputan pasien dari rumah menuju rumah sakit.
- Pengantaran pasien dari rumah sakit menuju rumah.
- Rujukan antarrumah sakit berdasarkan koordinasi fasilitas kesehatan.
- Transportasi kontrol kesehatan dan pasien pascaoperasi yang layak dipindahkan.
- Transportasi pasien dalam kota dan luar kota.
- Penyediaan tandu serta pendamping tenaga medis sesuai kebutuhan, kompetensi, dan ketersediaan.

Website harus membedakan layanan transportasi pasien non-darurat dengan layanan kegawatdaruratan. Petugas yang kompeten harus menilai kelayakan transportasi pasien yang memerlukan dukungan medis.

### 4.2 Pengantaran jenazah dalam kota

- Penjemputan jenazah dari rumah sakit, rumah duka, atau rumah pribadi.
- Pengantaran jenazah menuju rumah keluarga, rumah duka, atau tempat pemakaman.
- Penjadwalan perjalanan dan koordinasi dengan keluarga.
- Penambahan produk seperti kain kafan atau peti sesuai kebutuhan.

### 4.3 Pengantaran jenazah luar kota

- Pemulangan jenazah antarkota, antarkabupaten, dan antarprovinsi.
- Estimasi tarif berdasarkan jarak, rute, tol, penyeberangan, dan operasional.
- Pemeriksaan dokumen perjalanan yang dibutuhkan.
- Penugasan pengemudi dan armada yang sesuai.
- Pelacakan perjalanan dan konfirmasi serah terima.

### 4.4 Perlengkapan jenazah

Menyediakan kain kafan, peti jenazah, kapas, kapur barus, kantong jenazah, keranda, dan berbagai perlengkapan pemulasaraan serta pemakaman.

### 4.5 Pemulasaraan jenazah

Layanan tambahan berupa pemandian, pengafanan, persiapan pemakaman, serta pendampingan pengurusan jenazah apabila tersedia petugas atau mitra yang kompeten. Pelaksanaan layanan menyesuaikan agama, kepercayaan, dan kebutuhan keluarga.

## 5. Fitur Pemesanan Ambulans

Pelanggan dapat melakukan pemesanan tanpa wajib membuat akun. Sistem menyediakan pilihan pemesanan sekarang dan terjadwal.

### 5.1 Formulir pemesanan

| Field | Tipe | Ketentuan |
|---|---|---|
| Jenis layanan | Pilihan | Wajib: pasien, jenazah dalam kota, jenazah luar kota, atau pemulasaraan |
| Waktu penjemputan | Pilihan | Sekarang atau terjadwal |
| Tanggal dan jam | Tanggal/waktu | Wajib apabila terjadwal |
| Lokasi penjemputan | Alamat/peta | Wajib, dapat memilih pin lokasi |
| Lokasi tujuan | Alamat/peta | Wajib, dapat memilih pin lokasi |
| Nama pemesan | Teks | Wajib |
| Nomor WhatsApp | Telepon | Wajib, validasi nomor dan verifikasi sesuai kebutuhan |
| Kebutuhan pasien | Pilihan | Non-darurat, tandu, penilaian/pendamping tenaga medis |
| Kebutuhan tambahan jenazah | Pilihan | Kain kafan, peti, pemulasaraan |
| Catatan | Teks panjang | Opsional, minimalkan informasi sensitif |
| Persetujuan | Checkbox | Syarat layanan dan pemberitahuan privasi |

### 5.2 Fungsi sistem pemesanan

- Menentukan titik penjemputan dan tujuan melalui peta.
- Menghitung estimasi jarak dan durasi perjalanan.
- Menampilkan estimasi biaya serta komponen tarif.
- Memeriksa ketersediaan armada dan petugas.
- Menghasilkan nomor pemesanan unik.
- Mengirim notifikasi pesanan baru kepada admin.
- Memberikan konfirmasi harga akhir dan jadwal kepada pelanggan.
- Menyediakan mekanisme perubahan jadwal dan pembatalan.

Untuk kondisi gawat darurat, tampilkan tombol telepon 119 dan arahan agar pelanggan tidak menunggu konfirmasi pemesanan online. Jangan menjanjikan keberangkatan sebelum armada dan petugas dikonfirmasi.

## 6. Fitur Kalkulator Biaya Ambulans

### 6.1 Komponen biaya

| Komponen | Sistem perhitungan |
|---|---|
| Tarif dasar | Berdasarkan jenis layanan |
| Tarif perjalanan | Berdasarkan kilometer yang ditagihkan |
| Biaya tol | Berdasarkan rute |
| Biaya penyeberangan | Jika diperlukan |
| Biaya tunggu | Berdasarkan durasi |
| Tenaga medis | Berdasarkan kebutuhan dan persetujuan |
| Perlengkapan tambahan | Berdasarkan harga produk |
| Biaya lainnya | Sesuai ketentuan yang disetujui pelanggan |

```text
Total estimasi = Tarif dasar + (Jarak x Tarif per km)
               + Biaya tol + Biaya penyeberangan + Biaya tunggu
               + Biaya tenaga medis + Produk tambahan + Biaya lainnya
```

### 6.2 Contoh konfigurasi tarif (simulasi)

| Jenis layanan | Tarif dasar | Tarif/km |
|---|---:|---:|
| Ambulans pasien | Rp350.000 | Rp5.000 |
| Jenazah dalam kota | Rp300.000 | Rp5.000 |
| Jenazah luar kota | Rp500.000 | Rp6.500 |

### 6.3 Contoh simulasi

Pelanggan memesan pengantaran jenazah luar kota sejauh 150 km.

| Rincian | Biaya |
|---|---:|
| Tarif dasar | Rp500.000 |
| 150 km x Rp6.500 | Rp975.000 |
| **Total sebelum biaya tambahan** | **Rp1.475.000** |
| Paket kain kafan (opsional) | Rp250.000 |
| Peti jenazah (opsional) | Rp1.500.000 |
| **Total jika kedua produk ditambahkan** | **Rp3.225.000** |

Admin dapat mengubah tarif dasar, tarif per kilometer, minimum tarif, biaya tambahan, serta ketentuan jarak satu arah atau pulang-pergi melalui dashboard. Sistem perlu menyimpan rincian tarif saat pelanggan menyetujui pesanan agar perubahan tarif berikutnya tidak mengubah tagihan lama secara otomatis.

## 7. Fitur Toko Perlengkapan Jenazah (E-Commerce)

Pelanggan dapat membeli produk secara terpisah maupun bersamaan dengan pemesanan mobil jenazah.

### 7.1 Kategori produk

| Kategori | Variasi |
|---|---|
| Kain kafan | Laki-laki, perempuan, anak |
| Peti jenazah | Standar, premium, ukuran khusus |
| Perlengkapan pemulasaraan | Kapas, sabun, kapur barus, sarung tangan |
| Kantong jenazah | Ukuran dan spesifikasi berbeda |
| Keranda | Keranda dan perlengkapan pendukung |
| Paket lengkap | Bundling produk pemulasaraan |

### 7.2 Contoh katalog

| Nama produk | Harga simulasi |
|---|---:|
| Paket kain kafan laki-laki | Rp250.000 |
| Paket kain kafan perempuan | Rp300.000 |
| Paket kain kafan anak | Rp150.000 |
| Peti jenazah standar | Rp1.500.000 |
| Peti jenazah premium | Rp3.500.000 |
| Kantong jenazah | Rp250.000 |
| Paket perlengkapan pemulasaraan | Rp450.000 |
| Paket perlengkapan jenazah lengkap | Rp750.000 |

### 7.3 Fitur halaman produk

- Foto, deskripsi, harga, spesifikasi, dan ketersediaan stok.
- Pilihan ukuran, jenis, variasi, dan jumlah barang.
- Pencarian dan filter produk.
- Keranjang belanja dan checkout.
- Pembelian melalui WhatsApp atau langsung melalui website.
- Pengiriman ke alamat pelanggan atau bersama mobil jenazah.
- Invoice otomatis dan riwayat transaksi.
- Pengelolaan diskon serta rekomendasi produk tambahan yang relevan.

## 8. Fitur Paket Layanan Jenazah

### 8.1 Paket Pengantaran

**Harga simulasi mulai Rp500.000.**

- Mobil jenazah dan pengemudi.
- Penjemputan dan pengantaran ke lokasi tujuan.
- Cakupan perjalanan sesuai rincian paket.

### 8.2 Paket Pemulasaraan

**Harga simulasi mulai Rp1.250.000.**

- Mobil jenazah dan pengemudi.
- Paket kain kafan dan perlengkapan pemulasaraan.
- Petugas pemandian dan pengafanan.
- Pengantaran dalam kota sesuai batas paket.

### 8.3 Paket Layanan Lengkap

**Harga simulasi mulai Rp3.500.000.**

- Mobil jenazah dan pengemudi.
- Perlengkapan pemulasaraan lengkap.
- Peti jenazah apabila diperlukan dan termasuk dalam rincian paket.
- Petugas pemulasaraan.
- Koordinasi administrasi dan pendampingan keluarga.
- Pengantaran sesuai cakupan paket.

Admin dapat menambah, mengubah, menonaktifkan, dan mengatur isi paket. Harga akhir dan pengecualian paket harus ditampilkan secara jelas sebelum persetujuan. Jangan mengenakan biaya dua kali untuk produk yang sudah termasuk paket.

## 9. Alur Pemesanan Pelanggan

```mermaid
flowchart TD
    A[Pelanggan mengakses website] --> B{Pilih kebutuhan}
    B -->|Layanan ambulans| C[Isi data penjemputan, tujuan, jadwal dan kebutuhan]
    B -->|Produk| D[Pilih produk dan jumlah barang]
    C --> E[Estimasi harga dan cek ketersediaan]
    D --> E
    E --> F[Admin memeriksa dan mengonfirmasi pesanan]
    F --> G{Pelanggan menyetujui harga?}
    G -->|Tidak| H[Revisi atau batalkan pesanan]
    G -->|Ya| I[Pembayaran sesuai kesepakatan]
    I --> J{Jenis pesanan}
    J -->|Layanan| K[Penugasan armada dan pelaksanaan perjalanan]
    J -->|Produk| L[Persiapan dan pengiriman produk]
    K --> M[Konfirmasi serah terima]
    L --> M
    M --> N[Pesanan selesai dan invoice]
```

Untuk pemesanan layanan, pemeriksaan kebutuhan pasien, dokumen, dan ketersediaan petugas dilakukan sebelum konfirmasi. Pembayaran tidak boleh menghambat permintaan pertolongan medis darurat.

## 10. Fitur Pelacakan Pesanan (Live Tracking)

Pelanggan dapat memantau status pesanan melalui tautan aman yang dikirimkan melalui WhatsApp atau halaman cek pesanan dengan verifikasi akses.

### 10.1 Status perjalanan

| Status | Keterangan |
|---|---|
| Pesanan diterima | Permintaan masuk ke sistem |
| Menunggu konfirmasi | Admin memeriksa kebutuhan dan ketersediaan |
| Dikonfirmasi | Harga dan jadwal telah disetujui |
| Pengemudi ditugaskan | Armada dan pengemudi ditetapkan |
| Menuju penjemputan | Armada berangkat |
| Tiba di penjemputan | Armada mencapai lokasi awal |
| Menuju tujuan | Perjalanan pengantaran berlangsung |
| Selesai | Serah terima telah dikonfirmasi |
| Dibatalkan | Pesanan dihentikan dengan alasan tercatat |

### 10.2 Contoh tampilan tracking

```text
Nomor pesanan : AMB-20261209-001
Status        : Menuju lokasi penjemputan
Armada        : AMB-003
Estimasi tiba : 15 menit (simulasi)

[Peta lokasi penjemputan, posisi armada, dan lokasi tujuan]

[x] Pesanan diterima
[x] Pesanan dikonfirmasi
[x] Pengemudi ditugaskan
[>] Menuju lokasi penjemputan
[ ] Tiba di lokasi penjemputan
[ ] Menuju lokasi tujuan
[ ] Layanan selesai
```

Fitur membutuhkan GPS perangkat armada atau aplikasi pengemudi. Posisi diperbarui secara berkala, dengan informasi waktu pembaruan terakhir. Apabila koneksi terputus, tampilkan posisi terakhir dan jangan menyatakannya sebagai posisi langsung. Akses lokasi dibatasi bagi pelanggan terkait dan petugas berwenang; pelacakan berakhir setelah perjalanan selesai.

## 11. Sistem Pembayaran

| Metode | Keterangan |
|---|---|
| QRIS | Pembayaran melalui aplikasi yang mendukung QRIS |
| Transfer bank | Pembayaran melalui rekening resmi |
| E-wallet | Sesuai dukungan payment gateway |
| Virtual account | Nomor pembayaran untuk setiap tagihan |
| Tunai | Dicatat oleh petugas berwenang |
| Uang muka | DP dan pelunasan sesuai kesepakatan |
| Tagihan instansi | Pembayaran berdasarkan kontrak mitra |

Fitur mencakup pencatatan uang muka, pelunasan, riwayat pembayaran, pembatalan, pengembalian dana, dan invoice PDF otomatis. Status pembayaran dipisahkan dari status perjalanan.

Status pembayaran: `unpaid`, `pending`, `partially_paid`, `paid`, `failed`, `expired`, `refunded`.

Untuk pembayaran online, backend memverifikasi notifikasi resmi payment gateway, mencegah pemrosesan transaksi ganda, dan mencocokkan nominal tagihan. Admin tidak boleh mengandalkan tangkapan layar pembayaran sebagai satu-satunya bukti untuk transaksi otomatis.

## 12. Dashboard Super Admin

Dashboard merupakan pusat pengelolaan pemesanan, armada, stok, pelanggan, pendapatan, dan pengeluaran.

### 12.1 Ringkasan dashboard (simulasi)

| Indikator | Nilai |
|---|---:|
| Total pendapatan | Rp48.750.000 |
| Total transaksi | 96 |
| Pemesanan ambulans | 72 |
| Penjualan produk | 24 |
| Armada tersedia | 4 dari 6 |
| Armada bertugas | 2 |

### 12.2 Data grafik pendapatan (simulasi)

| Bulan | Layanan ambulans | Penjualan produk |
|---|---:|---:|
| Juli | Rp18.000.000 | Rp4.000.000 |
| Agustus | Rp21.000.000 | Rp6.000.000 |
| September | Rp25.000.000 | Rp7.000.000 |
| Oktober | Rp28.000.000 | Rp8.500.000 |
| November | Rp32.000.000 | Rp10.000.000 |
| Desember | Rp36.000.000 | Rp12.750.000 |

### 12.3 Pemesanan terbaru (simulasi)

| Nomor | Layanan | Status |
|---|---|---|
| AMB-001 | Antar pasien | Dalam perjalanan |
| AMB-002 | Jenazah luar kota | Menunggu |
| AMB-003 | Jenazah dalam kota | Selesai |
| PRD-004 | Paket kain kafan | Selesai |

### 12.4 Menu dashboard admin

| Menu | Fungsi |
|---|---|
| Dashboard | Ringkasan aktivitas perusahaan |
| Pemesanan pasien | Mengelola transportasi pasien |
| Pemesanan jenazah | Mengelola pengantaran jenazah |
| Jadwal keberangkatan | Kalender perjalanan |
| Manajemen armada | Data kendaraan, ketersediaan, dan servis |
| Manajemen pengemudi | Data pengemudi dan penugasan |
| Manajemen tenaga medis | Data petugas pendamping |
| Manajemen produk | Tambah, edit, dan nonaktifkan produk |
| Persediaan | Stok masuk, keluar, dan penyesuaian |
| Paket layanan | Mengatur isi dan tarif paket |
| Pelanggan | Mengelola data pelanggan |
| Mitra | Mengelola rumah sakit, yayasan, dan instansi |
| Transaksi | Mengelola pembayaran dan pengembalian dana |
| Pengeluaran | Mencatat biaya operasional |
| Keuangan | Pendapatan, laba, dan laporan |
| Promo | Voucher dan diskon |
| Konten website | Artikel, banner, FAQ, dan halaman |
| Pengaturan | Tarif, identitas, pengguna, dan sistem |

## 13. Manajemen Armada Ambulans

### 13.1 Contoh data armada

| Kode | Jenis armada | Contoh kendaraan | Status |
|---|---|---|---|
| AMB-001 | Transportasi pasien | Toyota Hiace | Tersedia |
| AMB-002 | Mobil jenazah luar kota | Toyota Innova | Bertugas |
| AMB-003 | Mobil jenazah dalam kota | Daihatsu Gran Max | Perawatan |

Contoh di atas hanya ilustrasi, bukan rekomendasi bahwa setiap model kendaraan otomatis memenuhi standar ambulans.

### 13.2 Data dan fungsi manajemen armada

- Nomor polisi, kode armada, jenis kendaraan, kapasitas, dan fasilitas.
- Pengemudi serta petugas pendamping yang ditugaskan.
- Status ketersediaan, jadwal perjalanan, dan kilometer kendaraan.
- Riwayat servis, jadwal penggantian oli, dan masa berlaku dokumen.
- Riwayat pembersihan dan disinfeksi.
- Riwayat perjalanan, pendapatan, dan biaya per armada.
- Validasi bentrok jadwal untuk mencegah pemesanan ganda.
- Pemisahan armada pasien dan jenazah sesuai fungsi, kelengkapan, dan persyaratan operasional.

Status armada: `available`, `reserved`, `on_trip`, `maintenance`, `cleaning`, `inactive`.

## 14. Dashboard Pengemudi

Pengemudi memiliki akun khusus yang dapat diakses melalui smartphone atau PWA.

### 14.1 Contoh tampilan penugasan

```text
Pengemudi       : Driver 01
Armada          : AMB-001
Layanan         : Pengantaran jenazah luar kota (contoh tugas)
Penjemputan     : Bandung
Tujuan          : Jakarta
Estimasi jarak  : 150 km (simulasi)
Jadwal jemput   : 09.00 WIB

[Terima Penugasan]
[Mulai Menuju Penjemputan]
[Konfirmasi Tiba]
[Mulai Pengantaran]
[Selesaikan Perjalanan]
```

Pada implementasi nyata, sistem hanya menampilkan penugasan yang sesuai dengan jenis dan kelayakan armada; kode armada pada mockup tidak menetapkan kelayakan kendaraan.

### 14.2 Fitur pengemudi

- Melihat jadwal dan menerima penugasan.
- Membuka navigasi menuju penjemputan dan tujuan.
- Memperbarui status perjalanan ketika aman dilakukan.
- Mengirim lokasi GPS selama penugasan aktif.
- Mencatat biaya BBM, tol, parkir, dan bukti pengeluaran.
- Melakukan konfirmasi serah terima.
- Mengakses riwayat perjalanan.
- Melaporkan kendala atau insiden kepada dispatcher.

## 15. Sistem Manajemen Persediaan Barang

### 15.1 Contoh data persediaan

| Kode | Nama barang | Stok | Status |
|---|---|---:|---|
| PRD-001 | Kain kafan laki-laki | 45 | Tersedia |
| PRD-002 | Kain kafan perempuan | 30 | Tersedia |
| PRD-003 | Peti jenazah standar | 8 | Tersedia |
| PRD-004 | Peti jenazah premium | 2 | Stok menipis |
| PRD-005 | Kantong jenazah | 0 | Habis |
| PRD-006 | Kapas pemulasaraan | 50 | Tersedia |

### 15.2 Fitur persediaan

- Harga modal, harga jual, SKU, satuan, dan stok minimum per produk.
- Data pemasok dan pembelian barang.
- Stok masuk, stok keluar, mutasi, dan stok opname.
- Reservasi stok untuk pesanan yang telah dikonfirmasi.
- Pengurangan stok saat barang dikeluarkan, termasuk untuk paket layanan.
- Pelepasan stok reservasi saat pesanan batal.
- Notifikasi stok minimum.
- Pencegahan stok negatif dan pengurangan ganda.
- Laporan keuntungan penjualan produk dan nilai persediaan.

## 16. Sistem Laporan Keuangan

Sistem memisahkan pendapatan jasa ambulans dan penjualan produk. Setiap perjalanan memiliki pencatatan biaya operasional tersendiri.

### 16.1 Contoh laporan operasional bulanan (simulasi)

| Keterangan | Nominal |
|---|---:|
| Pendapatan ambulans pasien | Rp12.000.000 |
| Pendapatan mobil jenazah dalam kota | Rp8.000.000 |
| Pendapatan mobil jenazah luar kota | Rp16.000.000 |
| Pendapatan penjualan produk | Rp12.750.000 |
| **Total pendapatan** | **Rp48.750.000** |
| Biaya BBM | Rp5.000.000 |
| Biaya pengemudi | Rp6.500.000 |
| Biaya tol | Rp2.500.000 |
| Modal produk terjual | Rp5.000.000 |
| Perawatan kendaraan | Rp1.500.000 |
| Biaya operasional lainnya | Rp2.000.000 |
| **Total biaya** | **Rp22.500.000** |
| **Surplus operasional** | **Rp26.250.000** |

- Persentase surplus operasional: 53,85%.
- Persentase biaya: 46,15%.
- Surplus tersebut belum memperhitungkan pajak, penyusutan, dan biaya lain yang belum dimasukkan.

### 16.2 Jenis laporan

| Laporan | Kegunaan |
|---|---|
| Pendapatan | Ringkasan penjualan jasa dan produk |
| Pengeluaran | Biaya per kategori, perjalanan, dan armada |
| Laba rugi | Pendapatan dikurangi HPP dan beban |
| Arus kas | Penerimaan dan pengeluaran kas aktual |
| Piutang | Tagihan pelanggan dan mitra yang belum lunas |
| Persediaan | Stok, mutasi, dan nilai barang |
| Kinerja armada | Jumlah perjalanan, pendapatan, dan biaya |
| Kinerja pengemudi | Jumlah penugasan dan penyelesaian |

Laporan dapat difilter berdasarkan tanggal, bulan, tahun, pengemudi, armada, jenis layanan, produk, dan cabang. Pengguna berwenang dapat mengunduh laporan PDF atau Excel.

## 17. Hak Akses Pengguna (Multi-Role)

| Pengguna | Hak akses |
|---|---|
| Owner | Ringkasan seluruh bisnis, laporan, dan pengaturan strategis |
| Super Admin | Pengaturan sistem, pengguna, dan hak akses |
| Customer Service | Pemesanan dan komunikasi pelanggan |
| Dispatcher | Penjadwalan serta penugasan armada dan pengemudi |
| Pengemudi | Penugasan sendiri dan status perjalanan |
| Tenaga medis | Informasi pasien sesuai kebutuhan dan kewenangan |
| Petugas pemulasaraan | Penugasan pemulasaraan |
| Petugas gudang | Produk, persediaan, dan pemenuhan pesanan |
| Finance | Pembayaran, pengeluaran, dan laporan keuangan |
| Pelanggan | Pesanan sendiri, pembayaran, dan tracking |
| Mitra | Pemesanan dan riwayat transaksi instansi sendiri |

Hak akses diatur menggunakan Role-Based Access Control (RBAC). Setiap pengguna hanya dapat mengakses informasi yang diperlukan untuk tugasnya, termasuk pembatasan akses data kesehatan dan lokasi.

## 18. Integrasi WhatsApp Otomatis

Sistem dapat mengirim notifikasi ketika pesanan diterima, harga dikonfirmasi, pengemudi ditugaskan, armada berangkat, pembayaran diterima, dan pesanan selesai. Integrasi menggunakan WhatsApp Business API dengan template yang sesuai dan persetujuan pelanggan.

### 18.1 Contoh notifikasi pelanggan

```text
AMBULANS CARE

Terima kasih telah menghubungi layanan kami.
Berikut rincian pemesanan Anda:

Nomor pesanan : AMB-20261209-001
Layanan       : Pengantaran Jenazah Luar Kota
Penjemputan   : Bandung
Tujuan        : Jakarta
Total biaya   : Rp1.475.000
Status        : Pemesanan dikonfirmasi

Kami akan menghubungi Anda mengenai jadwal penjemputan
serta informasi armada.
```

Pesan otomatis tidak perlu memuat informasi medis atau informasi pribadi sensitif. Tautan tracking harus memiliki akses terbatas. Sistem menyimpan status pengiriman notifikasi dan menyediakan mekanisme penanganan pesan gagal.

## 19. Fitur Kemitraan Rumah Sakit dan Instansi

Website dapat melayani pelanggan individu (B2C) dan pelanggan institusi (B2B).

### 19.1 Target mitra

- Rumah sakit, klinik, dan puskesmas.
- Masjid, yayasan sosial, dan rumah duka.
- Perusahaan dan instansi pemerintahan.
- Organisasi kemasyarakatan.

### 19.2 Fitur portal mitra

- Akun institusi dan pengelolaan petugas pemesan.
- Pemesanan berulang dan terjadwal.
- Tarif berdasarkan kontrak.
- Riwayat transaksi dan invoice.
- Tagihan bulanan dan pemantauan piutang.
- Pengaturan batas kredit dan persetujuan transaksi bila diperlukan.
- Laporan layanan institusi sesuai hak akses.

## 20. Fitur Tambahan Website

| Fitur | Kegunaan |
|---|---|
| Live Chat | Konsultasi langsung dengan admin |
| Click to Call | Menghubungi petugas melalui telepon |
| Floating WhatsApp | Akses komunikasi dari seluruh halaman |
| Booking tanpa login | Mempercepat permintaan pemesanan |
| Jadwal online | Melihat ketersediaan layanan |
| Galeri armada | Menampilkan kondisi kendaraan aktual |
| Testimoni | Ulasan dengan persetujuan pelanggan |
| FAQ | Menjawab pertanyaan umum |
| Blog | Informasi dan edukasi |
| Multi-cabang | Mengelola lokasi operasional |
| Notifikasi internal | Memberitahu admin tentang pesanan baru |
| Pusat pengaduan | Menangani keluhan pelanggan |
| Audit log | Mencatat aktivitas dan perubahan data |
| Backup database | Melindungi data operasional |
| Manajemen dokumen | Mengelola dokumen perjalanan secara aman |

## 21. SEO dan Pemasaran Website

Sebagai ilustrasi apabila pusat operasional berada di Bandung, website dapat menggunakan halaman berikut.

| Target kata kunci | URL |
|---|---|
| Ambulans Bandung | `/ambulans-bandung` |
| Ambulans 24 jam Bandung | `/ambulans-24-jam` |
| Jasa antar jemput pasien | `/antar-jemput-pasien` |
| Sewa ambulans luar kota | `/ambulans-luar-kota` |
| Mobil jenazah Bandung | `/mobil-jenazah-bandung` |
| Mobil jenazah luar kota | `/mobil-jenazah-luar-kota` |
| Ambulans Bandung Jakarta | `/rute/bandung-jakarta` |
| Jual kain kafan Bandung | `/produk/kain-kafan` |
| Jual peti jenazah | `/produk/peti-jenazah` |
| Jasa pemulasaraan jenazah | `/pemulasaraan-jenazah` |

### 21.1 Strategi SEO dan pemasaran

- Gunakan judul halaman, meta description, heading, dan URL yang jelas.
- Optimalkan kecepatan website dan aksesibilitas perangkat mobile.
- Gunakan sitemap XML, robots.txt, canonical URL, dan structured data sesuai isi halaman aktual.
- Integrasikan Google Search Console dan analitik dengan pengaturan privasi yang sesuai.
- Kelola Google Business Profile dan informasi kontak yang konsisten.
- Gunakan Google Ads serta konten edukasi terkait layanan.
- Kembangkan kerja sama dengan rumah sakit, yayasan, dan instansi.
- Buat halaman wilayah hanya untuk daerah yang benar-benar dilayani. Klaim layanan 24 jam hanya boleh dipublikasikan apabila didukung operasional nyata.

## 22. Rekomendasi Teknologi Pengembangan

| Komponen | Rekomendasi teknologi |
|---|---|
| Frontend | Next.js |
| UI | Tailwind CSS dan shadcn/ui |
| Backend | Laravel REST API |
| Database | PostgreSQL |
| Sistem antrean dan cache | Redis |
| Peta dan navigasi | Google Maps API atau penyedia yang sesuai |
| Live tracking | GPS dan WebSocket |
| Payment gateway | Midtrans atau Xendit |
| Notifikasi | WhatsApp Business API |
| Penyimpanan file | S3-compatible object storage |
| Server | VPS atau cloud server |
| Deployment | Docker dan Nginx |
| Aplikasi pengemudi | Progressive Web App (PWA) |
| Keamanan | HTTPS, RBAC, OTP, 2FA |

Pilihan teknologi ini merupakan rekomendasi arsitektur, bukan kewajiban. Untuk tahap awal, aplikasi Laravel terintegrasi juga dapat menjadi alternatif yang lebih sederhana. Kebutuhan tracking GPS latar belakang pada PWA harus diuji pada perangkat pengemudi; aplikasi native atau perangkat GPS khusus dapat diperlukan apabila pelacakan latar belakang tidak andal.

### 22.1 Arsitektur sistem

```mermaid
flowchart TD
    A[Website pelanggan] --> D[Backend Laravel REST API]
    B[Dashboard admin] --> D
    C[PWA atau aplikasi pengemudi] --> D
    D --> E[(PostgreSQL)]
    D --> F[(Redis Queue dan Cache)]
    D --> G[Object Storage]
    D --> H[Maps API]
    D --> I[Payment Gateway]
    D --> J[WhatsApp Business API]
    D --> K[WebSocket dan Tracking GPS]
```

## 23. Struktur Database

### 23.1 Daftar tabel utama

| Nama tabel | Fungsi |
|---|---|
| `users` | Akun pengguna |
| `roles` | Jenis hak akses |
| `permissions` | Hak akses setiap fitur |
| `customers` | Data pelanggan |
| `patients` | Data pasien yang diperlukan |
| `drivers` | Data pengemudi |
| `medical_staff` | Data tenaga medis |
| `vehicles` | Data armada |
| `vehicle_maintenance` | Riwayat perawatan kendaraan |
| `services` | Jenis layanan |
| `service_rates` | Pengaturan tarif |
| `bookings` | Pemesanan layanan |
| `booking_items` | Rincian layanan dan produk tambahan |
| `trips` | Data perjalanan |
| `tracking_locations` | Riwayat lokasi armada |
| `products` | Produk perlengkapan jenazah |
| `product_categories` | Kategori produk |
| `product_variants` | Variasi produk |
| `stock_movements` | Mutasi persediaan |
| `suppliers` | Pemasok barang |
| `orders` | Pesanan produk |
| `order_items` | Rincian pesanan produk |
| `payments` | Data pembayaran |
| `invoices` | Data tagihan |
| `expenses` | Pengeluaran operasional |
| `partners` | Data mitra |
| `notifications` | Notifikasi pengguna |
| `reviews` | Ulasan pelanggan |
| `audit_logs` | Riwayat aktivitas sistem |
| `settings` | Pengaturan website |

Tabel tambahan sesuai kebutuhan: `branches`, `role_permissions`, `user_roles`, `service_packages`, `package_items`, `stock_reservations`, `booking_status_histories`, `documents`, dan `refunds`.

### 23.2 Relasi inti (rancangan awal)

```mermaid
erDiagram
    CUSTOMERS ||--o{ BOOKINGS : membuat
    CUSTOMERS ||--o{ ORDERS : membeli
    SERVICES ||--o{ SERVICE_RATES : memiliki
    SERVICES ||--o{ BOOKINGS : dipilih
    BOOKINGS ||--o{ BOOKING_ITEMS : berisi
    BOOKINGS ||--o{ TRIPS : dijadwalkan
    VEHICLES ||--o{ TRIPS : digunakan
    DRIVERS ||--o{ TRIPS : menjalankan
    TRIPS ||--o{ TRACKING_LOCATIONS : mencatat
    VEHICLES ||--o{ VEHICLE_MAINTENANCE : dirawat
    PRODUCT_CATEGORIES ||--o{ PRODUCTS : mengelompokkan
    PRODUCTS ||--o{ PRODUCT_VARIANTS : memiliki
    PRODUCT_VARIANTS ||--o{ STOCK_MOVEMENTS : mencatat
    ORDERS ||--o{ ORDER_ITEMS : berisi
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : dibeli
    INVOICES ||--o{ PAYMENTS : dibayar
```

Relasi invoice dengan pesanan layanan dan produk perlu ditentukan pada desain database final agar mendukung checkout gabungan tanpa tagihan ganda. Gunakan foreign key, indeks, transaksi database, dan validasi perubahan status.

## 24. Keamanan, Privasi, dan Keselamatan Layanan

Website mengelola informasi pelanggan, pasien, keluarga, dan lokasi perjalanan. Keamanan harus menjadi bagian utama pengembangan.

- Gunakan HTTPS, enkripsi informasi sensitif, dan penyimpanan kata sandi yang aman.
- Terapkan pembatasan akses berdasarkan peran dan objek transaksi.
- Gunakan 2FA untuk admin serta OTP atau tautan terbatas untuk tracking pelanggan.
- Validasi masukan, pembatasan percobaan login, proteksi unggahan berkas, dan audit log.
- Cadangkan database secara terjadwal dan uji pemulihan data.
- Terapkan minimisasi data, pemberitahuan privasi, dasar pemrosesan yang sesuai, serta kebijakan retensi dan penghapusan data.
- Hindari menampilkan identitas pasien atau lokasi perjalanan pada halaman publik.
- Pisahkan informasi medis dari kebutuhan operasional umum.
- Bedakan transportasi non-darurat dan kegawatdaruratan medis. Petugas yang kompeten harus menilai kelayakan pemindahan pasien.
- Tampilkan akses telepon 119 untuk keadaan gawat darurat; jangan menjadikan pemesanan online sebagai pengganti pertolongan darurat.
- Verifikasi izin operasional, kompetensi petugas, kelengkapan armada, prosedur disinfeksi, dan dokumen pengantaran jenazah sebelum layanan dijalankan.

Dokumen ini tidak menetapkan kepatuhan hukum atau izin operasional. Persyaratan aktual, termasuk perlindungan data pribadi dan layanan kesehatan, perlu dikonfirmasi dengan pihak berwenang sebelum peluncuran.

## 25. Tahapan Pengembangan Website

### Tahap 1: Website dan sistem pemesanan (MVP)

- Company profile dan halaman layanan ambulans.
- Katalog perlengkapan jenazah.
- Pemesanan online tanpa login wajib.
- Kalkulator tarif dan konfirmasi admin.
- Integrasi WhatsApp dasar.
- Dashboard admin dasar, autentikasi, keamanan, serta pengelolaan armada dan jadwal minimum.
- Pengujian pemesanan dari smartphone.

### Tahap 2: E-Commerce dan manajemen bisnis

- Keranjang, checkout, dan payment gateway.
- Manajemen stok dan produk.
- Manajemen armada dan pengemudi lanjutan.
- Invoice otomatis dan laporan keuangan.
- Dashboard pengemudi dan pembaruan status perjalanan.
- Penanganan pembatalan dan pengembalian dana.

### Tahap 3: Otomatisasi dan ekspansi bisnis

- GPS live tracking dan WebSocket.
- Penugasan pengemudi dengan validasi ketersediaan.
- Sistem multi-cabang.
- Dashboard mitra dan tagihan instansi.
- PWA atau aplikasi pengemudi sesuai hasil pengujian GPS.
- Analitik bisnis dan peningkatan otomasi.

### 25.1 Kriteria penerimaan utama sebelum peluncuran

- Pelanggan dapat mengirim permintaan layanan dari perangkat mobile.
- Admin dapat mengonfirmasi harga, jadwal, dan ketersediaan armada.
- Sistem menolak bentrok jadwal armada dan pengemudi.
- Harga akhir sesuai dengan rincian yang disetujui pelanggan.
- Pemesanan produk tidak menyebabkan stok negatif atau pengurangan ganda.
- Pelanggan tidak dapat mengakses pesanan atau tracking milik pihak lain.
- Pembayaran terverifikasi, invoice akurat, dan pembatalan tercatat.
- Backup dapat dipulihkan dan hak akses telah diuji.
- Prosedur operasional, privasi, dan keselamatan telah diperiksa sebelum layanan diaktifkan.

## 26. Rekomendasi Nama Website

| Nama brand | Karakter |
|---|---|
| Ambulans Care | Profesional dan mudah dipahami |
| Amanah Ambulans | Religius dan terpercaya |
| Sahabat Ambulans | Humanis dan dekat dengan masyarakat |
| Ambulans Nusantara | Cocok untuk ekspansi nasional |
| Medika Transport | Profesional dan medis |
| CareTransit | Modern dan fleksibel |
| Mitra Ambulans Indonesia | Cocok untuk kemitraan institusi |
| Ambulans Prima | Sederhana dan profesional |

Nama tersebut merupakan ide awal. Periksa ketersediaan domain, merek, dan identitas bisnis sebelum menetapkan nama resmi.

## 27. Kesimpulan Konsep Bisnis

Website dibangun dengan lima modul bisnis utama.

| Modul | Fungsi utama |
|---|---|
| Ambulance Booking System | Pemesanan ambulans pasien dan mobil jenazah |
| Funeral E-Commerce | Penjualan kain kafan, peti, dan perlengkapan jenazah |
| Fleet Management System | Pengelolaan armada, pengemudi, jadwal, dan GPS |
| Partnership Management | Kemitraan rumah sakit, yayasan, dan instansi |
| Business Management System | Persediaan, transaksi, keuangan, dan analitik bisnis |

```mermaid
flowchart TD
    A[Integrated Ambulance and Funeral Management System]
    A --> B[Ambulance Booking]
    A --> C[Funeral E-Commerce]
    A --> D[Fleet Management]
    A --> E[Partnership Management]
    A --> F[Business Management]
    B --> G[Dashboard Terintegrasi]
    C --> G
    D --> G
    E --> G
    F --> G
```

Website ini menjadi sistem manajemen bisnis layanan ambulans dan kebutuhan jenazah yang terintegrasi, mulai dari pemesanan pelanggan hingga laporan keuangan owner.

Untuk tahap awal, model penyedia layanan dengan armada yang dikelola sendiri merupakan salah satu pilihan. Jika perusahaan belum memiliki armada sendiri, model kerja sama dengan penyedia yang memenuhi persyaratan dapat dipertimbangkan. Setelah operasional stabil, sistem dapat dikembangkan menjadi marketplace ambulans dengan mekanisme verifikasi mitra, pengaturan tanggung jawab, standar layanan, dan pembagian pendapatan yang jelas.

## Catatan Implementasi Akhir

- Seluruh data nominal, contoh pesanan, kendaraan, dan lokasi dalam dokumen ini merupakan simulasi.
- Jam operasional, cakupan wilayah, tarif, jenis kendaraan, identitas perusahaan, dan ketersediaan petugas harus ditentukan oleh owner.
- Mockup, kalkulator, formulir, grafik, dan peta interaktif dari konsep sebelumnya direpresentasikan sebagai wireframe teks, tabel, formula, dan diagram Mermaid dalam Markdown agar dokumen dapat digunakan sebagai spesifikasi pengembangan.
- Diagram Mermaid dapat dirender pada editor Markdown yang mendukung Mermaid. Editor lain akan menampilkan kode diagram sebagai teks.
- Belum ada integrasi eksternal, kode aplikasi produksi, verifikasi izin, atau pengujian layanan aktual dalam dokumen ini.
