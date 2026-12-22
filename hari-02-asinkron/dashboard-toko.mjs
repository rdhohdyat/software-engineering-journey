const urlProduk = "https://dummyjson.com/products?limit=5";
const urlKategori = "https://dummyjson.com/products/categories";

async function ambilJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();

  return data;
}

async function tampilkanDashboard() {
  const [products, categories] = await Promise.all([
    ambilJson(urlProduk),
    ambilJson(urlKategori),
  ]);

  const getProductCategory = (category) => {
    const findCategory = categories.find((item) => item.slug === category);

    if (!findCategory) throw new Error("tidak ada category ditemukan");

    return findCategory.name;
  };

  console.log("=== DASHBOARD TOKO ===");
  
  products.products.forEach((item) => {
    console.log(`Produk   : ${item.title}`);
    console.log(`Harga    : ${item.price}`);
    console.log(`Kategori : ${getProductCategory(item.category)}`);
    console.log("");
  });
}

console.time("Waktu muat");
try {
  await tampilkanDashboard();
} catch (error) {
  console.error("Dashboard gagal dimuat", error.message);
  process.exitCode = 1;
} finally {
  console.timeEnd("Waktu muat");
}
