// Jalankan: node test.js
const assert = require("assert");
const { hitungTarif } = require("./calc.js");

const luar = { dasar: 500000, perKm: 6500 };
assert.strictEqual(hitungTarif(luar, 150, 0), 1475000); // contoh di docs/konsep-website.md
assert.strictEqual(hitungTarif(luar, 150, 250000 + 1500000), 3225000);
assert.throws(() => hitungTarif(luar, -1, 0));
assert.throws(() => hitungTarif(luar, NaN, 0));
console.log("OK");
