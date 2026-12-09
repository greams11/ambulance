"use client";
import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/data";
import Icon from "./Icon";

// Status mengikuti tabel di docs/konsep-website.md (bagian 10). progress = posisi armada di rute (0 garasi, 0.3 jemput, 1 tujuan).
const STEPS = [
  { nama: "Pesanan diterima", eta: "Menunggu konfirmasi admin", progress: 0 },
  { nama: "Dikonfirmasi", eta: "Harga dan jadwal disetujui", progress: 0 },
  { nama: "Pengemudi ditugaskan", eta: "Armada AMB-003 bersiap", progress: 0 },
  { nama: "Menuju lokasi penjemputan", eta: "Estimasi tiba 15 menit", progress: 0.3 },
  { nama: "Tiba di lokasi penjemputan", eta: "Armada telah tiba", progress: 0.3 },
  { nama: "Menuju lokasi tujuan", eta: "Estimasi tiba 40 menit", progress: 1 },
  { nama: "Layanan selesai", eta: "Serah terima dikonfirmasi", progress: 1 },
];
const RUTE = "M60 240 C 160 250, 200 120, 300 150 S 480 60, 540 70";
const JEDA = 3000;

export default function Tracking() {
  const [step, setStep] = useState(3);
  const [jalan, setJalan] = useState(true);
  const [pos, setPos] = useState({ x: 60, y: 240 });
  const rute = useRef<SVGPathElement>(null);
  const p = useRef(0);

  useEffect(() => {
    if (!jalan) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), JEDA);
    return () => clearTimeout(t);
  }, [step, jalan]);

  useEffect(() => {
    const path = rute.current!;
    const len = path.getTotalLength();
    const dari = p.current, ke = STEPS[step].progress;
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2400;
    const mulai = performance.now();
    let id = 0;
    const tik = (now: number) => {
      const t = dur ? Math.min((now - mulai) / dur, 1) : 1;
      p.current = dari + (ke - dari) * (1 - Math.pow(1 - t, 3));
      const pt = path.getPointAtLength(p.current * len);
      setPos({ x: pt.x, y: pt.y });
      if (t < 1) id = requestAnimationFrame(tik);
    };
    id = requestAnimationFrame(tik);
    return () => cancelAnimationFrame(id);
  }, [step]);

  const pickup = (() => { const path = rute.current; return path ? path.getPointAtLength(path.getTotalLength() * 0.3) : { x: 250, y: 160 }; })();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-5">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Nomor pesanan</p>
            <p className="font-display text-xl font-bold text-navy">AMB-20261209-001</p>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Contoh simulasi</span>
        </div>
        <ol className="mt-5 grid gap-0">
          {STEPS.map((s, i) => {
            const selesai = i < step, aktif = i === step;
            return (
              <li key={s.nama} className="relative flex gap-3 pb-4 last:pb-0">
                {i < STEPS.length - 1 && <span className={`absolute left-[13px] top-7 h-full w-0.5 ${selesai ? "bg-medis" : "bg-slate-200"}`} />}
                <span className={`relative grid size-7 shrink-0 place-items-center rounded-full text-white transition ${selesai ? "bg-medis" : aktif ? "bg-navy ring-4 ring-medis/25" : "bg-slate-200"}`}>
                  {selesai ? <Icon name="check" className="size-4" /> : aktif ? <span className="size-2 rounded-full bg-mint motion-safe:animate-pulse" /> : null}
                </span>
                <div className={aktif ? "" : "opacity-60"}>
                  <p className={`text-sm font-semibold ${aktif ? "text-navy" : ""}`}>{s.nama}</p>
                  {aktif && <p className="text-xs text-medis">{s.eta}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid gap-4 lg:col-span-3">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-muda shadow-sm">
          <svg viewBox="0 0 600 300" className="w-full" role="img" aria-label="Peta simulasi posisi armada">
            <defs>
              <pattern id="jalan" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M60 0H0V60" fill="none" stroke="#11786c" strokeOpacity=".08" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width="600" height="300" fill="url(#jalan)" />
            <path d={RUTE} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
            <path ref={rute} d={RUTE} fill="none" stroke="#11786c" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
            <g transform={`translate(${pickup.x} ${pickup.y})`}>
              <circle r="9" fill="#fff" stroke="#113b46" strokeWidth="4" />
              <text y="-16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#113b46">Jemput</text>
            </g>
            <g transform="translate(540 70)">
              <circle r="9" fill="#d95353" stroke="#fff" strokeWidth="3" />
              <text y="-16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#113b46">Tujuan</text>
            </g>
            <g transform={`translate(${pos.x} ${pos.y})`}>
              <circle r="16" fill="#d95353" className="motion-safe:animate-cincin [transform-box:fill-box] origin-center" />
              <circle r="15" fill="#d95353" stroke="#fff" strokeWidth="3" />
              <path d="M0-7v14M-7 0h14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </svg>
          <div className="absolute left-4 top-4 rounded-2xl bg-white/95 px-4 py-2 shadow-lg">
            <p className="text-xs text-slate-500">Armada AMB-003</p>
            <p className="font-bold text-navy">{STEPS[step].nama}</p>
            <p className="text-sm font-semibold text-medis">{STEPS[step].eta}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setJalan(!jalan)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-medis">
            {jalan ? "Jeda simulasi" : "Putar simulasi"}
          </button>
          <button type="button" onClick={() => setStep(0)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-medis">
            Ulangi dari awal
          </button>
        </div>
        <p className="text-sm text-slate-500">
          Ini contoh tampilan dengan data simulasi. Posisi armada langsung akan aktif setelah GPS armada dan sistem pelacakan
          terpasang. Jika koneksi terputus, yang ditampilkan adalah posisi terakhir dan akan diberi keterangan waktu pembaruan.
        </p>

        <form className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const no = String(new FormData(e.currentTarget).get("no")).trim();
            window.open(waLink(`Halo, saya ingin cek status pesanan nomor ${no}.`), "_blank", "noopener");
          }}>
          <label className="grid min-w-48 flex-1 gap-1.5 text-sm font-semibold text-navy">Cek status pesanan Anda
            <input name="no" required placeholder="Nomor pesanan, mis. AMB-20261209-001"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 focus:border-medis focus:bg-white focus:outline-none focus:ring-4 focus:ring-medis/15" />
          </label>
          <button type="submit" className="rounded-full bg-navy px-5 py-2.5 font-semibold text-white transition motion-safe:hover:-translate-y-0.5">Tanya via WhatsApp</button>
        </form>
      </div>
    </div>
  );
}
