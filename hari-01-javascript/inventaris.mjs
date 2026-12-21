export function buatInventaris(namaCabang) {
  let inventaris = [];

  function ambilProduk(id) {}

  function validasiJumlah(jumlah) {
    if (!Number.isInteger(jumlah))
      throw new Error("Jumlah harus berupa bilangan bulat");

    if (jumlah <= 0) throw new Error("Jumlah harus besar dari 0");
  }

  return {
    tambahProduk: (data) => {
      const { id, harga, stok } = data;
      const sudahAda = inventaris.some((item) => item.id === id);

      if (!Number.isInteger(harga))
        throw new Error("Harga harus berupa bilangan bulat");

      if (!Number.isInteger(stok))
        throw new Error("Stok harus berupa bilangan bulat");

      if (sudahAda) throw new Error("ID produk sudah terdaftar");

      if (stok < 0) throw new Error("Stok tidak boleh negatif");

      if (harga <= 0) throw new Error("Harga harus besar dari 0");

      inventaris = [...inventaris, { ...data }];
    },
    hapusProduk: (id) => {
      const produk = inventaris.find((item) => item.id === id);
      if (!produk) throw new Error("Produk tidak ditemukan");
      inventaris = inventaris.filter((item) => item.id !== id);
    },
    tambahStok: (id, jumlah) => {
      const sudahAda = inventaris.some((item) => item.id === id);

      if (!sudahAda) throw new Error("Produk tidak ada");

      validasiJumlah(jumlah);

      inventaris = inventaris.map((item) => {
        if (item.id === id) {
          return { ...item, stok: item.stok + jumlah };
        }
        return item;
      });
    },
    kurangiStok: (id, jumlah) => {
      const produk = inventaris.find((item) => item.id === id);

      if (!produk) throw new Error("Produk tidak ada");

      validasiJumlah(jumlah);

      if (produk.stok < jumlah) throw new Error("Stok tidak mencukupi");

      inventaris = inventaris.map((item) => {
        if (item.id === id) {
          return { ...item, stok: item.stok - jumlah };
        }
        return item;
      });
    },
    cariProduk: (id) => {
      const produk = inventaris.find((item) => item.id === id);
      if (!produk) {
        throw new Error("Produk tidak ditemukan!");
      }
      return { ...produk };
    },
    daftarProduk: () => {
      return inventaris.map((item) => {
        return { ...item };
      });
    },
    ringkasan: () => {
      const calculate = inventaris.reduce(
        (acc, item) => {
          acc.totalJenisProduk = inventaris.length;
          acc.totalStok += item.stok;
          acc.totalNilaiInventaris += item.harga * item.stok;
          return acc;
        },
        { totalJenisProduk: 0, totalStok: 0, totalNilaiInventaris: 0 },
      );

      return {
        namaCabang,
        ...calculate,
      };
    },
    reset: () => {
      inventaris = [];
    },
  };
}
