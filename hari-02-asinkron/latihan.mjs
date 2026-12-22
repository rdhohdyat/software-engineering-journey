export async function gabung(kiri, kanan) {
  return Promise.all([kiri(), kanan()]);
}
