import AmbulanceArt from "@/components/AmbulanceArt";
import Icon, { type IconName } from "@/components/Icon";
import Pesan from "@/components/Pesan";
import Reveal from "@/components/Reveal";
import Tracking from "@/components/Tracking";
import { CONFIG, FAQ, LANGKAH, LAYANAN, PAKET, PRODUK, rp, waLink } from "@/lib/data";

const wrap = "mx-auto max-w-6xl px-5";
const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition motion-safe:hover:-translate-y-0.5";
const kartu = "group h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition motion-safe:hover:-translate-y-1.5 hover:shadow-xl hover:shadow-medis/10";
const ubin = "grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-medis to-[#0f9a88] text-white shadow-lg shadow-medis/25";

const KEUNGGULAN: [IconName, string, string][] = [
  ["user", "Tanpa akun", "Pesan langsung, tanpa daftar."],
  ["calc", "Estimasi transparan", "Rincian biaya terlihat sejak awal."],
  ["check", "Dikonfirmasi admin", "Harga dan jadwal dipastikan dulu."],
  ["lock", "Privasi terjaga", "Data secukupnya, tanpa halaman publik."],
];

function Judul({ label, judul, terang }: { label: string; judul: string; terang?: boolean }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className={`text-sm font-bold uppercase tracking-widest ${terang ? "text-mint" : "text-medis"}`}>{label}</p>
      <h2 className={`mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl ${terang ? "text-white" : "text-navy"}`}>{judul}</h2>
    </Reveal>
  );
}

export default function Home() {
  const pesanWa = waLink("Halo, saya ingin bertanya tentang layanan Ambulans Care.");
  return (
    <>
      <div className="bg-darurat px-4 py-2 text-center text-sm text-white">
        Kondisi gawat darurat? Hubungi <a className="font-bold underline" href="tel:119">119</a> sekarang, jangan menunggu konfirmasi pemesanan online.
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-deep/85 text-white backdrop-blur-lg">
        <div className={`${wrap} flex items-center justify-between gap-4 py-3`}>
          <a href="#" className="flex items-center gap-2.5 font-bold">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-medis to-mint"><Icon name="plus" className="size-5" /></span>
            <span className="whitespace-nowrap text-base sm:text-lg">{CONFIG.nama}</span>
          </a>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            {[["#layanan", "Layanan"], ["#produk", "Produk"], ["#paket", "Paket"], ["#lacak", "Lacak"], ["#faq", "FAQ"]].map(([h, t]) => (
              <a key={h} href={h} className="transition hover:text-white">{t}</a>
            ))}
          </nav>
          <a href="#pesan" className={`${btn} whitespace-nowrap bg-white px-4 py-2 text-sm text-navy`}>Pesan Sekarang</a>
        </div>
      </header>

      <section className="hero-bg relative overflow-hidden pb-28 pt-14 text-white sm:pt-20">
        <div className="motion-safe:animate-hanyut absolute -left-20 top-10 size-72 rounded-full bg-mint/10 blur-3xl" />
        <div className={`${wrap} relative grid items-center gap-10 lg:grid-cols-2`}>
          <div className="grid gap-6">
            <span className="animate-naik inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
              <span className="size-2 rounded-full bg-mint motion-safe:animate-pulse" /> Pemesanan online tanpa akun
            </span>
            <h1 className="animate-naik font-display text-4xl font-bold leading-[1.1] sm:text-6xl [animation-delay:100ms]">
              Hadir dengan <span className="teks-gradasi">cepat dan penuh kepedulian</span> di saat yang berat.
            </h1>
            <p className="animate-naik max-w-xl text-lg text-white/75 [animation-delay:200ms]">
              Layanan ambulans pasien, pengantaran jenazah dalam dan luar kota, serta perlengkapan pemulasaraan. Semua dalam satu tempat.
            </p>
            <div className="animate-naik flex flex-wrap gap-3 [animation-delay:300ms]">
              <a href="#pesan" className={`${btn} bg-white text-navy shadow-xl`}>Cek Tarif &amp; Pesan <Icon name="arrow" className="size-5" /></a>
              <a href={pesanWa} className={`${btn} border border-white/30 text-white hover:bg-white/10`}><Icon name="chat" className="size-5" /> Hubungi Admin</a>
            </div>
          </div>

          <div className="animate-naik relative [animation-delay:250ms]">
            <div className="motion-safe:animate-melayang"><AmbulanceArt /></div>
            <div className="absolute -left-2 top-6 flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-navy shadow-xl backdrop-blur motion-safe:animate-melayang [animation-delay:1s] sm:-left-6">
              <Icon name="calc" className="size-5 text-medis" /> Estimasi biaya instan
            </div>
            <div className="absolute -right-2 bottom-4 flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-navy shadow-xl backdrop-blur motion-safe:animate-melayang [animation-delay:2s] sm:-right-4">
              <Icon name="chat" className="size-5 text-medis" /> Konfirmasi via WhatsApp
            </div>
          </div>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full text-white" aria-hidden="true">
          <path fill="currentColor" d="M0 80V40c240 40 480 40 720 10S1200 0 1440 30v50z" />
        </svg>
      </section>

      <section className="relative z-10 -mt-10 pb-6">
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {KEUNGGULAN.map(([ikon, t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg shadow-navy/5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muda text-medis"><Icon name={ikon} className="size-5" /></span>
                <div><p className="font-bold text-navy">{t}</p><p className="text-sm text-slate-500">{d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="layanan" className="py-16">
        <div className={wrap}>
          <Judul label="Layanan kami" judul="Pendamping perjalanan Anda, dari penjemputan hingga tujuan" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(LAYANAN).map((l, i) => (
              <Reveal key={l.nama} delay={i * 90}>
                <div className={kartu}>
                  <span className={ubin}><Icon name={l.ikon as IconName} /></span>
                  <h3 className="mt-5 text-lg font-bold text-navy">{l.nama}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{l.ket}</p>
                  {l.dasar > 0 && <p className="mt-4 inline-block rounded-full bg-muda px-3 py-1 text-sm font-bold text-medis">Mulai {rp(l.dasar)}</p>}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-500">Layanan pasien untuk transportasi non-darurat. Kelayakan pemindahan pasien dinilai petugas yang kompeten.</p>
        </div>
      </section>

      <section className="bg-pasir py-16">
        <div className={wrap}>
          <Judul label="Cara pemesanan" judul="Empat langkah sederhana" />
          <div className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-medis/30 md:block" />
            {LANGKAH.map(([t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="relative">
                  <span className="relative grid size-12 place-items-center rounded-full bg-navy font-display text-xl font-bold text-white ring-8 ring-pasir">{i + 1}</span>
                  <h3 className="mt-4 font-bold text-navy">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="produk" className="py-16">
        <div className={wrap}>
          <Judul label="Perlengkapan jenazah" judul="Kebutuhan pemulasaraan, siap diantar bersama layanan" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUK.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 80}>
                <a href="#pesan" className={`${kartu} flex flex-col gap-3 !p-5`}>
                  <span className="grid size-10 place-items-center rounded-xl bg-muda text-medis transition group-hover:bg-medis group-hover:text-white"><Icon name="box" className="size-5" /></span>
                  <h3 className="flex-1 font-semibold leading-snug text-navy">{p.nama}</h3>
                  <span className="flex items-center justify-between font-bold text-medis">{rp(p.harga)}<Icon name="plus" className="size-5 opacity-0 transition group-hover:opacity-100" /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="paket" className="hero-bg relative overflow-hidden py-16">
        <div className={`${wrap} relative`}>
          <Judul label="Paket layanan" judul="Pilih paket sesuai kebutuhan keluarga" terang />
          <div className="grid gap-5 md:grid-cols-3">
            {PAKET.map((p, i) => {
              const sorot = i === 2;
              return (
                <Reveal key={p.nama} delay={i * 100}>
                  <div className={`relative h-full rounded-3xl p-7 transition motion-safe:hover:-translate-y-1.5 ${sorot ? "bg-white text-slate-700 shadow-2xl shadow-black/30" : "border border-white/15 bg-white/10 text-white/85 backdrop-blur"}`}>
                    {sorot && <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-medis to-[#0f9a88] px-3 py-1 text-xs font-bold text-white">Paling lengkap</span>}
                    <h3 className={`text-lg font-bold ${sorot ? "text-navy" : "text-white"}`}>{p.nama}</h3>
                    <p className={`mt-3 font-display text-3xl font-bold ${sorot ? "text-medis" : "text-mint"}`}><span className="text-sm font-sans font-medium opacity-70">Mulai </span>{rp(p.mulai)}</p>
                    <ul className="mt-5 grid gap-2.5 text-sm">
                      {p.isi.map((x) => (
                        <li key={x} className="flex gap-2.5"><Icon name="check" className={`mt-0.5 size-4 shrink-0 ${sorot ? "text-medis" : "text-mint"}`} />{x}</li>
                      ))}
                    </ul>
                    <a href="#pesan" className={`${btn} mt-6 w-full ${sorot ? "bg-navy text-white" : "bg-white text-navy"}`}>Tanyakan paket</a>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-white/60">Harga akhir dan pengecualian paket dikonfirmasi admin sebelum Anda menyetujui.</p>
        </div>
      </section>

      <section id="pesan" className="bg-muda py-16">
        <div className={wrap}>
          <Judul label="Pemesanan" judul="Isi data, lihat estimasi, kirim lewat WhatsApp" />
          <Pesan />
        </div>
      </section>

      <section id="lacak" className="bg-pasir py-16">
        <div className={wrap}>
          <Judul label="Lacak pesanan" judul="Pantau perjalanan armada langkah demi langkah" />
          <Tracking />
        </div>
      </section>

      <section id="faq" className="py-16">
        <div className={`${wrap} max-w-3xl`}>
          <Judul label="FAQ" judul="Pertanyaan yang sering diajukan" />
          <div className="grid gap-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-5 transition open:border-medis/40 open:shadow-lg open:shadow-medis/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                  {q}
                  <Icon name="plus" className="size-5 shrink-0 text-medis transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-slate-500">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="hero-bg relative mx-auto grid max-w-6xl items-center gap-6 overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Butuh bantuan sekarang?</h2>
            <p className="mt-2 text-white/70">Untuk gawat darurat medis, telepon 119. Untuk pemesanan layanan, hubungi admin kami.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:119" className={`${btn} bg-darurat text-white`}><Icon name="phone" className="size-5" /> Telepon 119</a>
            <a href={pesanWa} className={`${btn} bg-white text-navy`}><Icon name="chat" className="size-5" /> WhatsApp Admin</a>
          </div>
        </div>
      </section>

      <footer className="bg-deep py-10 text-sm text-white/60">
        <div className={`${wrap} grid gap-6 md:grid-cols-3`}>
          <div>
            <p className="text-lg font-bold text-white">{CONFIG.nama}</p>
            <p className="mt-2">Melayani dengan Cepat, Aman, dan Penuh Kepedulian.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Kontak</p>
            <p className="mt-2">Alamat kantor dan kontak: isi sesuai data perusahaan.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Penting</p>
            <p className="mt-2">Untuk gawat darurat medis hubungi 119. Pemesanan online bukan pengganti pertolongan darurat.</p>
          </div>
        </div>
      </footer>

      <a href={pesanWa} aria-label="Chat WhatsApp" className="motion-safe:animate-denyut fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30">
        <Icon name="chat" className="size-7" />
      </a>
    </>
  );
}
