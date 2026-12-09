import Pesan from "@/components/Pesan";
import Reveal from "@/components/Reveal";
import { CONFIG, FAQ, LAYANAN, PAKET, PRODUK, rp, waLink } from "@/lib/data";

const wrap = "mx-auto max-w-5xl px-4";
const kartu = "rounded-xl border border-teal-100 bg-white p-4 shadow-sm motion-safe:transition motion-safe:hover:-translate-y-1 hover:shadow-lg";
const btn = "inline-block rounded-lg px-5 py-3 font-semibold transition motion-safe:hover:-translate-y-0.5";

function Bagian({ id, judul, alt, children }: { id: string; judul: string; alt?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`py-10 ${alt ? "bg-muda" : ""}`}>
      <div className={wrap}>
        <Reveal><h2 className="mb-5 text-2xl font-bold text-navy">{judul}</h2></Reveal>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="bg-darurat px-4 py-2 text-center text-sm text-white">
        Kondisi gawat darurat? Hubungi <a className="font-bold underline" href="tel:119">119</a> sekarang, jangan menunggu konfirmasi pemesanan online.
      </div>
      <header className="sticky top-0 z-10 bg-navy text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 py-2.5`}>
          <strong className="text-lg">{CONFIG.nama}</strong>
          <nav className="flex gap-4 text-sm">
            <a href="#layanan">Layanan</a><a href="#produk">Produk</a><a href="#paket">Paket</a>
            <a href="#pesan">Pesan &amp; Cek Tarif</a><a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <section className="bg-muda py-14">
        <div className={`${wrap} grid gap-3`}>
          <h1 className="animate-naik text-4xl font-bold leading-tight text-navy sm:text-5xl">Layanan Ambulans dan Pengantaran Jenazah</h1>
          <p className="animate-naik text-lg [animation-delay:100ms]">Melayani dengan Cepat, Aman, dan Penuh Kepedulian.</p>
          <div className="animate-naik flex flex-wrap gap-3 [animation-delay:200ms]">
            <a className={`${btn} bg-medis text-white`} href="#pesan">Pesan Sekarang</a>
            <a className={`${btn} border-2 border-medis bg-white text-medis`} href={waLink("Halo, saya ingin bertanya tentang layanan Ambulans Care.")}>Hubungi Admin</a>
          </div>
        </div>
      </section>

      <Bagian id="layanan" judul="Layanan Kami">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(LAYANAN).map((l) => (
            <Reveal key={l.nama}>
              <div className={`${kartu} h-full`}>
                <h3 className="font-semibold text-navy">{l.nama}</h3>
                <p className="my-1 text-sm text-slate-600">{l.ket}</p>
                {l.dasar > 0 && <span className="font-bold text-medis">Mulai {rp(l.dasar)}</span>}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-600">Layanan pasien untuk transportasi non-darurat. Kelayakan pemindahan pasien dinilai petugas yang kompeten.</p>
      </Bagian>

      <Bagian id="produk" judul="Perlengkapan Jenazah" alt>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUK.map((p) => (
            <Reveal key={p.id}>
              <div className={`${kartu} h-full`}>
                <h3 className="font-semibold text-navy">{p.nama}</h3>
                <span className="font-bold text-medis">{rp(p.harga)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Bagian>

      <Bagian id="paket" judul="Paket Layanan">
        <div className="grid gap-4 md:grid-cols-3">
          {PAKET.map((p) => (
            <Reveal key={p.nama}>
              <div className={`${kartu} h-full`}>
                <h3 className="font-semibold text-navy">{p.nama}</h3>
                <span className="font-bold text-medis">Mulai {rp(p.mulai)}</span>
                <ul className="mt-2 list-disc pl-5 text-sm">{p.isi.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-600">Harga akhir dan pengecualian paket dikonfirmasi admin sebelum Anda menyetujui.</p>
      </Bagian>

      <Bagian id="pesan" judul="Pesan & Cek Estimasi Biaya" alt>
        <Pesan />
      </Bagian>

      <Bagian id="faq" judul="FAQ">
        {FAQ.map(([q, a]) => (
          <details key={q} className="border-b border-slate-200 py-3">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-1 text-slate-600">{a}</p>
          </details>
        ))}
      </Bagian>

      <footer className="bg-navy py-6 text-sm text-teal-100">
        <div className={wrap}>
          <strong>{CONFIG.nama}</strong><br />
          Alamat kantor dan kontak: isi sesuai data perusahaan.<br />
          Untuk gawat darurat medis hubungi 119.
        </div>
      </footer>

      <a href={waLink("Halo, saya ingin bertanya tentang layanan Ambulans Care.")}
        className="motion-safe:animate-denyut fixed bottom-4 right-4 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white shadow-lg">
        WhatsApp
      </a>
    </>
  );
}
