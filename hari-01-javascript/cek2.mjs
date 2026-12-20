import assert from "node:assert/strict";
import * as m from "./latihan2.mjs";

try {
  const filmA = m.buatReservasi(100);
  const filmB = m.buatReservasi(50);

  filmA.pesan(30);
  filmB.pesan(10);

  assert.equal(filmA.sisa(), 70);
  assert.equal(filmB.sisa(), 40);

  assert.equal(filmA.pesan(80), false);
  assert.equal(filmA.sisa(), 70);

  filmA.batalkan(10);

  assert.equal(filmA.sisa(), 80);
  assert.equal(filmA.batalkan(30), false)

  filmA.reset();

  assert.equal(filmA.sisa(), 100)
  assert.equal(filmB.sisa(), 40)

  assert.equal(filmA.pesan(-30), false)

  console.log("lulus!");
} catch (e) {
  console.log("tidak lulus");
  console.error(e);
  process.exitCode = 1;
}
