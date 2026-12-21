import test from "node:test";
import assert from "node:assert/strict";
import { buatInventaris } from "./inventaris.mjs";

function buatDataProduk() {
  return {
    id: 1,
    nama: "Laptop",
    harga: 10000000,
    stok: 2,
  };
}

test("Berhasil menambahkan produk", () => {
  const jakarta = buatInventaris("Jakarta");

  const produk = {id: 1,
    nama: "Laptop",
    harga: 10000000,
    stok: 2,
  };

  jakarta.tambahProduk(produk);
  assert.deepEqual(jakarta.cariProduk(1), produk);
});

// test("Berhasil menambahkan produk", () => {
//   // Arrange — menyiapkan data
//   const jakarta = buatInventaris("Jakarta");

//   // Act — menjalankan operasi
//   jakarta.tambahProduk(produk);

//   // Assert — memeriksa hasil
//   assert.equal(jakarta.daftarProduk().length, 1);
//   assert.deepEqual(jakarta.cariProduk(1), produk);
// });
