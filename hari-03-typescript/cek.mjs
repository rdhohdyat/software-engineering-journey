import assert from "node:assert/strict";
import * as m from "./latihan.mts";

try {
  const buku = Object.freeze([
    { id: 1, judul: "Senja" },
    { id: 2, judul: "Laut" },
  ]);
  assert.equal(m.cari(buku, 2), buku[1]);
  assert.equal(m.cari([{ id: 7, harga: 15 }], 7)?.harga, 15);
  assert.equal(m.cari(buku, 3), undefined);
  assert.equal(m.cari([], 1), undefined);
  console.log(
    "Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.",
  );
} catch (e) {
  console.error(
    "Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.",
  );
  console.error(e);
  process.exitCode = 1;
}

try {
  const users = [
    { id: 1, nama: "Budi" },
    { id: 1, nama: "Andi" },
  ];

  assert.equal(m.cari(users, 1), users[0]);
  console.log("Lulus!");
} catch (e) {
  console.error(e);
  process.exitCode = 1;
}
