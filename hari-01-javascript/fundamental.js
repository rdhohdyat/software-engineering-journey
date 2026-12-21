const user = {
  id: 1,
  name: "Ridho",
  email: "rdho.hdyat@gmail.com",
  role: "admin",
};

// object destructuring
const { name, email, role } = user;

// alias
const { name: username } = user;

// default value
const { avatar = "default.jpg" } = user;

// nested destructuring
const user2 = {
  name: "Ridho",
  address: {
    city: "Jakarta",
    country: "Indonesia",
  },
};

const {
  address: { city, country },
} = user2;

// array destructuring
const buah = ["Apel", "Mangga", "Jeruk"];

const [pertama, kedua] = buah;

// spread operator

// spread pada array
const product = ["Laptop", "Mouse"];

const newProduct = [...product, "Monitor", "Headset"];

const frontend = ["React", "Vue", "Svelte"];
const backend = ["Laravel", "Nodejs", "Go"];

const techstack = [...frontend, ...backend];

// spread pada object
const user3 = {
  name: "Ridho",
  age: 23,
};

const userBaru = {
  ...user3,
  age: 23,
  job: "Software Engineer",
};

const produk = {
  nama: "Laptop",
  harga: 10000000,
  stok: 5,
};

const produkBaru = { ...produk, stok: 10 };

const user4 = {
  nama: "Ridho",
  email: "ridho@example.com",
  alamat: {
    kota: "Jakarta",
    provinsi: "DKI Jakarta",
    kodePos: "10110",
  },
};

const user4Baru = {
  ...user4,
  alamat: { ...user4.alamat, kota: "Bandung" },
};

const keranjang = [
  { id: 1, nama: "Laptop", jumlah: 1 },
  { id: 2, nama: "Mouse", jumlah: 2 },
  { id: 3, nama: "Keyboard", jumlah: 1 },
];

// const keranjangBaru = keranjang.map((item) => {
//   if (item.id === 2) {
//     return { ...item, jumlah: 5 };
//   }

//   return item;
// });

function tambahJumlah(keranjang, id) {
  const keranjangBaru = keranjang.map((item) => {
    if (item.id === id) {
      return { ...item, jumlah: item.jumlah + 1 };
    }
    return item;
  });

  return keranjangBaru;
}

function kurangiJumlah(keranjang, id) {
  const keranjangBaru = keranjang
    .map((item) => {
      if (item.id === id) {
        return { ...item, jumlah: item.jumlah - 1 };
      }
      return item;
    })
    .filter((item) => item.jumlah > 0);

  return keranjangBaru;
}

const hasil = kurangiJumlah(keranjang, 2);
// Mouse tersisa 1

const hasil2 = kurangiJumlah(hasil, 2);
// Mouse terhapus dari keranjang
//

const keranjang2 = [
  { id: 1, nama: "Laptop", harga: 10000000, jumlah: 1 },
  { id: 2, nama: "Mouse", harga: 150000, jumlah: 2 },
  { id: 3, nama: "Keyboard", harga: 500000, jumlah: 1 },
];

// const hitungTotal = (keranjang2) => {
//   const total = keranjang2.map((item) => {
//     return { ...item, total: item.harga * item.jumlah };
//   });
//   return total.map((item) => item.total).reduce((acc, c) => acc + c);
// };
//
// const hitungTotal = (keranjang2) => {
//   let total = 0;

//   for (const item of keranjang2) {
//     total += item.harga * item.jumlah;
//   }

//   return total;
// };
//

const hitungTotal = (keranjang) => {
  return keranjang.reduce((acc, item) => {
    return acc + item.harga * item.jumlah;
  }, 0);
};

// console.log(hitungTotal(keranjang2)); // 10800000
//
//
//
const keranjang3 = [
  { id: 1, nama: "Laptop", harga: 10000000, jumlah: 1 },
  { id: 2, nama: "Mouse", harga: 150000, jumlah: 2 },
  { id: 2, nama: "Mouse", harga: 150000, jumlah: 1 },
  { id: 3, nama: "Keyboard", harga: 500000, jumlah: 1 },
];

const hitungRingkasan = (keranjang) => {
  const produkUnik = new Set();

  return keranjang.reduce(
    (acc, item) => {
      produkUnik.add(item.id);

      acc.totalHarga += item.harga * item.jumlah;
      acc.totalBarang += item.jumlah;
      acc.totalJenisProduk = produkUnik.size;

      return acc;
    },
    { totalHarga: 0, totalBarang: 0, totalJenisProduk: 0 },
  );
};

// console.log(hitungRingkasan(keranjang3));
//

// rest parameter

function tampilkan(...data) {
  console.log(data);
}

function buatPesanan(nama, ...produk) {
  console.log(nama);
  console.log(produk);
}

// buatPesanan("Ridho", "Laptop", "Mouse", "Keyboard");

const user5 = {
  id: 1,
  nama: "Ridho",
  email: "ridho@example.com",
  role: "admin",
};

const { id, ...dataLain } = user5;

// arrow function dan this
const tambah = (a, b) => a + b;

// error handling / try and catch
// try {
//   console.log("mulai")
//   const data = JSON.parse("bukan JSON")
//   console.log("berhasil")
// } catch (error) {
//   console.log(error.name)
//   console.log(error.message)
//   console.log(error.stack)
// }

// console.log("selesai")
//
//
// function tarikSaldo(saldo, jumlah) {
//   if (jumlah > saldo) {
//     throw new Error("saldo tidak mencukupi");
//   }

//   return saldo - jumlah;
// }

// try {
//   const hasil = tarikSaldo(100000, 150000);
//   console.log(hasil);
// } catch (error) {
//   console.log(error.message);
// } finally {
//   console.log("membersihkan resource")
// }


