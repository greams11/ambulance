"use client";
import { useState } from "react";
import { hitungTarif } from "@/lib/calc";
import { CONFIG, LAYANAN, PRODUK, rp, waLink, type LayananId } from "@/lib/data";

const input = "w-full rounded-lg border border-slate-400 bg-white p-2.5 focus:outline-2 focus:outline-medis";
const label = "grid gap-1 text-sm font-semibold";

export default function Pesan() {
  const [layanan, setLayanan] = useState<LayananId>("pasien");
  const [waktu, setWaktu] = useState("Sekarang");
  const [km, setKm] = useState(0);
  const [produk, setProduk] = useState<string[]>([]);

  const tambahan = PRODUK.filter((p) => produk.includes(p.id));
  let total: number | null = null;
  try { total = hitungTarif(LAYANAN[layanan], km, tambahan.reduce((s, p) => s + p.harga, 0)); } catch {}

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const baris = [
      `*Pesanan ${CONFIG.nama}*`,
      `Layanan: ${LAYANAN[layanan].nama}`,
      `Waktu: ${waktu}${f.get("jadwal") ? " " + String(f.get("jadwal")).replace("T", " ") : ""}`,
      `Jemput: ${f.get("jemput")}`,
      `Tujuan: ${f.get("tujuan")}`,
      `Jarak: ${km} km`,
      `Produk: ${tambahan.map((p) => p.nama).join(", ") || "-"}`,
      `Estimasi: ${total === null ? "-" : rp(total)}`,
      `Nama: ${f.get("nama")}`,
      `WhatsApp: ${f.get("hp")}`,
      `Catatan: ${f.get("catatan") || "-"}`,
    ];
    window.open(waLink(baris.join("\n")), "_blank", "noopener");
  }

  return (
    <form onSubmit={kirim} className="grid max-w-xl gap-3">
      <label className={label}>Jenis layanan
        <select className={input} value={layanan} onChange={(e) => setLayanan(e.target.value as LayananId)}>
          {Object.entries(LAYANAN).map(([k, l]) => <option key={k} value={k}>{l.nama}</option>)}
        </select>
      </label>
      <label className={label}>Waktu penjemputan
        <select className={input} value={waktu} onChange={(e) => setWaktu(e.target.value)}>
          <option>Sekarang</option><option>Terjadwal</option>
        </select>
      </label>
      {waktu === "Terjadwal" && (
        <label className={label}>Tanggal dan jam
          <input className={input} type="datetime-local" name="jadwal" required />
        </label>
      )}
      <label className={label}>Lokasi penjemputan <input className={input} name="jemput" required /></label>
      <label className={label}>Lokasi tujuan <input className={input} name="tujuan" required /></label>
      <label className={label}>Perkiraan jarak (km)
        <input className={input} type="number" min={0} step={1} value={km} required
          onChange={(e) => setKm(e.target.valueAsNumber)} />
      </label>
      <fieldset className="rounded-lg border border-slate-300 p-3">
        <legend className="px-1 text-sm font-semibold">Tambah perlengkapan (opsional)</legend>
        {PRODUK.map((p) => (
          <label key={p.id} className="flex items-center gap-2 py-0.5 text-sm">
            <input type="checkbox" checked={produk.includes(p.id)}
              onChange={(e) => setProduk(e.target.checked ? [...produk, p.id] : produk.filter((x) => x !== p.id))} />
            {p.nama} ({rp(p.harga)})
          </label>
        ))}
      </fieldset>
      <label className={label}>Nama pemesan <input className={input} name="nama" required autoComplete="name" /></label>
      <label className={label}>Nomor WhatsApp
        <input className={input} type="tel" name="hp" required pattern="[0-9+ ]{9,16}" autoComplete="tel" />
      </label>
      <label className={label}>Catatan (opsional, hindari data medis sensitif)
        <textarea className={input} name="catatan" rows={2} />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" required className="mt-1" />
        Saya setuju data ini dikirim ke admin via WhatsApp untuk diproses.
      </label>
      <div>Estimasi biaya: <span className="text-2xl font-bold text-navy">{total === null ? "-" : rp(total)}</span></div>
      <p className="text-sm text-slate-600">
        Estimasi belum termasuk tol, penyeberangan, biaya tunggu, dan tenaga medis. Harga akhir dan ketersediaan armada
        dikonfirmasi admin; keberangkatan belum dijanjikan sebelum ada konfirmasi.
      </p>
      <button className="rounded-lg bg-medis px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-medis/90" type="submit">
        Kirim Pesanan via WhatsApp
      </button>
    </form>
  );
}
