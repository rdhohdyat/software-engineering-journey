import { cari } from "./latihan.mts";
// Jalankan dari folder hari-03-typescript dengan node dashboard-toko.mts
const urlProduct =
  "https://dummyjson.com/products?limit=5&select=id,title,price";
const urlUser =
  "https://dummyjson.com/users?limit=5&select=id,firstName,lastName,email";

interface Product {
  id: number;
  title: string;
  price: number;
}

interface ProductResponse extends Pagination {
  products: Product[];
}

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface UserResponse extends Pagination {
  users: User[];
}

interface Pagination {
  total: number;
  skip: number;
  limit: number;
}

function isProductResponse(data: unknown): data is ProductResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "products" in data &&
    Array.isArray(data.products) &&
    data.products.every(isProduct) &&
    "total" in data &&
    typeof data.total === "number" &&
    "skip" in data &&
    typeof data.skip === "number" &&
    "limit" in data &&
    typeof data.limit === "number"
  );
}
function isProduct(data: unknown): data is Product {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "title" in data &&
    typeof data.title === "string" &&
    "price" in data &&
    typeof data.price === "number"
  );
}

function isUserResponse(data: unknown): data is UserResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "users" in data &&
    Array.isArray(data.users) &&
    data.users.every(isUser) &&
    "total" in data &&
    typeof data.total === "number" &&
    "skip" in data &&
    typeof data.skip === "number" &&
    "limit" in data &&
    typeof data.limit === "number"
  );
}
function isUser(data: unknown): data is User {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "firstName" in data &&
    typeof data.firstName === "string" &&
    "lastName" in data &&
    typeof data.lastName === "string" &&
    "email" in data &&
    typeof data.email === "string"
  );
}

async function ambilData<T>(
  url: string,
  validator: (data: unknown) => data is T,
): Promise<T> {
  const respons = await fetch(url, { signal: AbortSignal.timeout(5000) });

  if (!respons.ok) {
    throw new Error(`HTTP ${respons.status}`);
  }

  const data: unknown = await respons.json();

  if (!validator(data)) {
    throw new Error("Format respons API tidak valid");
  } else {
    return data;
  }
}

const [userData, productData] = await Promise.all([
  ambilData(urlUser, isUserResponse),
  ambilData(urlProduct, isProductResponse),
]);

console.log(productData);
console.log(userData);
