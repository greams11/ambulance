// Total = tarif dasar + km x tarif/km + biaya tambahan (produk, tol, dll).
export function hitungTarif(layanan: { dasar: number; perKm: number }, km: number, tambahan: number) {
  if (!(km >= 0) || !(tambahan >= 0)) throw new Error("km dan tambahan harus angka >= 0");
  return layanan.dasar + km * layanan.perKm + tambahan;
}
