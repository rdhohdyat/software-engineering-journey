import assert from "node:assert/strict";
import * as m from "./latihan.mjs";

try {
  const mulai = [];
  let lepas;
  
  const tunggu = new Promise((ok) => {
    lepas = ok;
  });
  
  const hasil = m.gabung(
    () => {
      mulai.push("A");
      return tunggu;
    },
    async () => {
      mulai.push("B");
      return 2;
    },
  );
  
  await Promise.resolve();
  lepas(1);
  
  assert.deepEqual([...mulai].sort(), ["A", "B"]);
  assert.deepEqual(await hasil, [1, 2]);
  
  await assert.rejects(
    () =>
      m.gabung(
        async () => 1,
        async () => {
          throw Error("gagal");
        },
      ),
    /gagal/,
  );


  await assert.rejects(
    () =>
      m.gabung(
        async () => {
          throw Error("gagal");
        },
        async () => 1,
      ),
    /gagal/,
  );
  
  await assert.rejects(
    () =>
      m.gabung(
        async () => {
          throw Error("gagal");
        },
        async () => {
          throw Error("gagal")
        },
      ),
    /gagal/,
  );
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
