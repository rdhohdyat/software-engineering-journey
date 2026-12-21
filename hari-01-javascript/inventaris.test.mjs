import test, { describe, beforeEach } from "node:test";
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

describe("Manajemen Inventaris", () => {
  let jakarta;
  let product;

  beforeEach(() => {
    jakarta = buatInventaris("Jakarta");
    product = buatDataProduk();
  });

  test("TC-01 - Berhasil menambahkan produk", () => {
    jakarta.tambahProduk(product);
    assert.deepEqual(jakarta.cariProduk(1), product);
  });

  test("TC-02 - Menolak ID produk duplikat", () => {
    jakarta.tambahProduk(product);
    assert.throws(() => jakarta.tambahProduk(product), {
      message: "ID produk sudah terdaftar",
    });
    assert.deepEqual(jakarta.daftarProduk(), [product]);
  });

  test("TC-03 - Mengurangi stok hingga nol", () => {
    jakarta.tambahProduk(product);
    assert.throws(() => jakarta.kurangiStok(1, 3), {
      message: "Stok tidak mencukupi",
    });
    assert.equal(jakarta.cariProduk(1).stok, product.stok);
  });

  test("TC-04 - Melindungi data internal", () => {
    
  });

  // test("TC-05 - Menjaga independensi antar cabang", () => {});
});
