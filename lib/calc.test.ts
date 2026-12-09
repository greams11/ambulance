// Jalankan: npm test
import assert from "node:assert";
import { test } from "node:test";
import { hitungTarif } from "./calc.ts";

const luar = { dasar: 500000, perKm: 6500 };

test("contoh di docs/konsep-website.md", () => {
  assert.strictEqual(hitungTarif(luar, 150, 0), 1475000);
  assert.strictEqual(hitungTarif(luar, 150, 250000 + 1500000), 3225000);
});

test("menolak input tidak valid", () => {
  assert.throws(() => hitungTarif(luar, -1, 0));
  assert.throws(() => hitungTarif(luar, NaN, 0));
});
