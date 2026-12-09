// Total = tarif dasar + km x tarif/km + biaya tambahan (produk, tol, dll).
function hitungTarif(layanan, km, tambahan) {
  if (!(km >= 0) || !(tambahan >= 0)) throw new Error("km dan tambahan harus angka >= 0");
  return layanan.dasar + km * layanan.perKm + tambahan;
}

if (typeof module !== "undefined") module.exports = { hitungTarif };
