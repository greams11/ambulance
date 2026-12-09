const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (id) => document.getElementById(id);
const form = $("form");

// Data di data.js dikelola owner (bukan input pengguna), jadi aman dimasukkan sebagai HTML.
$("daftar-layanan").innerHTML = Object.values(LAYANAN).map((l) =>
  `<div class="card"><h3>${l.nama}</h3>${l.dasar ? `<span class="harga">Mulai ${rp(l.dasar)}</span>` : ""}</div>`).join("");
$("daftar-produk").innerHTML = PRODUK.map((p) =>
  `<div class="card"><h3>${p.nama}</h3><span class="harga">${rp(p.harga)}</span></div>`).join("");
$("daftar-paket").innerHTML = PAKET.map((p) =>
  `<div class="card"><h3>${p.nama}</h3><span class="harga">Mulai ${rp(p.mulai)}</span><ul>${p.isi.map((i) => `<li>${i}</li>`).join("")}</ul></div>`).join("");
form.layanan.innerHTML = Object.entries(LAYANAN).map(([k, l]) => `<option value="${k}">${l.nama}</option>`).join("");
$("pilih-produk").innerHTML = PRODUK.map((p) =>
  `<label><input type="checkbox" name="produk" value="${p.id}">${p.nama} (${rp(p.harga)})</label>`).join("");

const terpilih = () => PRODUK.filter((p) => form.querySelector(`input[name=produk][value="${p.id}"]`).checked);
const total = () => hitungTarif(LAYANAN[form.layanan.value], Number(form.km.value),
  terpilih().reduce((s, p) => s + p.harga, 0));

function update() {
  $("jadwal").hidden = form.waktu.value !== "Terjadwal";
  form.jadwal.required = !$("jadwal").hidden;
  try { $("total").textContent = rp(total()); } catch { $("total").textContent = "-"; }
}
form.addEventListener("input", update);
update();

const wa = (teks) => `https://wa.me/${CONFIG.wa}${teks ? "?text=" + encodeURIComponent(teks) : ""}`;
$("hubungi").href = $("wa-float").href = wa("Halo, saya ingin bertanya tentang layanan Ambulans Care.");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const l = LAYANAN[form.layanan.value];
  const baris = [
    `*Pesanan ${CONFIG.nama}*`,
    `Layanan: ${l.nama}`,
    `Waktu: ${form.waktu.value}${form.jadwal.value ? " " + form.jadwal.value.replace("T", " ") : ""}`,
    `Jemput: ${form.jemput.value}`,
    `Tujuan: ${form.tujuan.value}`,
    `Jarak: ${form.km.value} km`,
    `Produk: ${terpilih().map((p) => p.nama).join(", ") || "-"}`,
    `Estimasi: ${rp(total())}`,
    `Nama: ${form.nama.value}`,
    `WhatsApp: ${form.hp.value}`,
    `Catatan: ${form.catatan.value || "-"}`,
  ];
  window.open(wa(baris.join("\n")), "_blank", "noopener");
});

// Munculkan elemen saat masuk layar; tanpa IntersectionObserver elemen tetap terlihat.
const io = "IntersectionObserver" in window && new IntersectionObserver((es) =>
  es.forEach((e) => e.isIntersecting && (e.target.classList.add("tampil"), io.unobserve(e.target))), { threshold: 0.15 });
document.querySelectorAll(".card, h2").forEach((el) => {
  if (!io) return;
  el.classList.add("reveal");
  io.observe(el);
});
