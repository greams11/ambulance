"use client";
import { useState } from "react";
import { hitungTarif } from "@/lib/calc";
import { CONFIG, LAYANAN, PRODUK, rp, waLink, type LayananId } from "@/lib/data";
import Icon from "./Icon";

const input = "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 transition focus:border-medis focus:bg-white focus:outline-none focus:ring-4 focus:ring-medis/15";
const label = "grid gap-1.5 text-sm font-semibold text-navy";

export default function Pesan() {
  const [layanan, setLayanan] = useState<LayananId>("pasien");
  const [waktu, setWaktu] = useState("Sekarang");
  const [km, setKm] = useState(0);
  const [produk, setProduk] = useState<string[]>([]);

  const tambahan = PRODUK.filter((p) => produk.includes(p.id));
  const hargaProduk = tambahan.reduce((s, p) => s + p.harga, 0);
  const l = LAYANAN[layanan];
  let total: number | null = null;
  try { total = hitungTarif(l, km, hargaProduk); } catch {}
  const biayaKm = total === null ? 0 : km * l.perKm;

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const baris = [
      `*Pesanan ${CONFIG.nama}*`,
      `Layanan: ${l.nama}`,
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

  const baris = (nama: string, nilai: number) => (
    <div className="flex justify-between gap-3 border-b border-white/10 py-2 text-sm text-white/80">
      <span>{nama}</span><span className="font-semibold text-white">{rp(nilai)}</span>
    </div>
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-5">
      <aside className="hero-bg relative overflow-hidden rounded-3xl p-6 text-white shadow-xl lg:sticky lg:top-24 lg:col-span-2">
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-mint/20 blur-3xl" />
        <p className="relative text-sm font-semibold uppercase tracking-widest text-mint">Estimasi biaya</p>
        <p className="relative mt-1 font-display text-4xl font-bold sm:text-5xl">{total === null ? "-" : rp(total)}</p>
        <div className="relative mt-5">
          {baris("Tarif dasar", l.dasar)}
          {baris(`Jarak ${Number.isFinite(km) ? km : 0} km × ${rp(l.perKm)}`, biayaKm)}
          {baris(`Perlengkapan (${tambahan.length})`, hargaProduk)}
        </div>
        <p className="relative mt-4 text-xs leading-relaxed text-white/60">
          Belum termasuk tol, penyeberangan, biaya tunggu, dan tenaga medis. Harga akhir dan ketersediaan armada dikonfirmasi
          admin; keberangkatan belum dijanjikan sebelum ada konfirmasi.
        </p>
        <a href="tel:119" className="relative mt-5 flex items-center gap-3 rounded-2xl bg-darurat/90 px-4 py-3 text-sm font-semibold">
          <Icon name="phone" className="size-5 shrink-0" /> Gawat darurat? Telepon 119 sekarang.
        </a>
      </aside>

      <form onSubmit={kirim} className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
        <label className={label}>Jenis layanan
          <select className={input} value={layanan} onChange={(e) => setLayanan(e.target.value as LayananId)}>
            {Object.entries(LAYANAN).map(([k, v]) => <option key={k} value={k}>{v.nama}</option>)}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>Waktu penjemputan
            <select className={input} value={waktu} onChange={(e) => setWaktu(e.target.value)}>
              <option>Sekarang</option><option>Terjadwal</option>
            </select>
          </label>
          <label className={label}>Perkiraan jarak (km)
            <input className={input} type="number" min={0} step={1} value={Number.isNaN(km) ? "" : km} required
              onChange={(e) => setKm(e.target.valueAsNumber)} />
          </label>
        </div>
        {waktu === "Terjadwal" && (
          <label className={label}>Tanggal dan jam
            <input className={input} type="datetime-local" name="jadwal" required />
          </label>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>Lokasi penjemputan <input className={input} name="jemput" required /></label>
          <label className={label}>Lokasi tujuan <input className={input} name="tujuan" required /></label>
        </div>

        <fieldset className="rounded-2xl border border-slate-200 p-4">
          <legend className="px-2 text-sm font-semibold text-navy">Tambah perlengkapan (opsional)</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {PRODUK.map((p) => {
              const on = produk.includes(p.id);
              return (
                <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm transition ${on ? "border-medis bg-muda" : "border-slate-200 hover:border-medis/50"}`}>
                  <input type="checkbox" className="size-4 accent-[#11786c]" checked={on}
                    onChange={(e) => setProduk(e.target.checked ? [...produk, p.id] : produk.filter((x) => x !== p.id))} />
                  <span className="flex-1">{p.nama}</span>
                  <span className="font-semibold text-medis">{rp(p.harga)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>Nama pemesan <input className={input} name="nama" required autoComplete="name" /></label>
          <label className={label}>Nomor WhatsApp
            <input className={input} type="tel" name="hp" required pattern="[0-9+ ]{9,16}" autoComplete="tel" />
          </label>
        </div>
        <label className={label}>Catatan (opsional, hindari data medis sensitif)
          <textarea className={input} name="catatan" rows={2} />
        </label>
        <label className="flex items-start gap-2.5 text-sm">
          <input type="checkbox" required className="mt-1 size-4 accent-[#11786c]" />
          Saya setuju data ini dikirim ke admin via WhatsApp untuk diproses.
        </label>
        <button type="submit" className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-medis to-[#0f9a88] px-6 py-3.5 font-semibold text-white shadow-lg shadow-medis/30 transition motion-safe:hover:-translate-y-0.5 hover:shadow-xl">
          <Icon name="chat" className="size-5" /> Kirim Pesanan via WhatsApp
          <Icon name="arrow" className="size-5 transition group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  );
}
