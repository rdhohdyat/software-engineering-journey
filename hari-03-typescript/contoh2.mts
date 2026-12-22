function tampilkanSaldo(saldo: number | undefined) {
  if (saldo === undefined) {
    console.log("Saldo tidak tersedia");
    return;
  }

  console.log(saldo);
}

function kembalikan<T>(data: T): T {
  return data;
}

// const hasil = kembalikan(100);
// hasil.toUpperCase();
//

function ambilPertama<T>(data: T[]): T | undefined {
  return data[0];
}

const angka = ambilPertama([10, 20, 30]);
const nama = ambilPertama(["Ridho", "Budi"]);

// const produk = ambilPertama([
//   { id: 1, nama: "Laptop", harga: 10000 },
//   { id: 2, nama: "Mouse", harga: 5000 }
// ]);

// if (produk === undefined) {
//   throw new Error("Produk tidak ditemukan");
// }

function cetakNama<T extends { nama: string }>(data: T) {
  console.log(data.nama);
}

function cari<T extends { id: number }>(data: T[], id: number): T | undefined {
  return data.find((item) => item.id === id);
}

const users = [{ id: 1, nama: "Ridho", email: "ridho@example.com" }];

const products = [{ id: 1, nama: "Laptop", harga: 10000 }];

const product = cari(products, 1);

if (product === undefined) {
  throw new Error("Produk tidak ditemukan");
}

function ambilA(data: { id: number }): { id: number } {
  return data;
}

function ambilB<T extends { id: number }>(data: T): T {
  return data;
}

const produk = {
  id: 1,
  nama: "Laptop",
  harga: 10000,
};

const a = ambilA(produk);
const b = ambilB(produk);

function cariData<T extends { id: number }>(
  data: T[],
  id: number,
): T | undefined {
  return data.find((item) => item.id === id);
}

const karyawan = [
  { id: 1, nama: "Budi", gaji: 5000000 },
  { id: 2, nama: "Andi", gaji: 7000000 },
];

const hasil = cariData(karyawan, 3);

if (hasil === undefined) {
  throw new Error("tidak ada karyawan");
}

console.log(hasil.gaji);
