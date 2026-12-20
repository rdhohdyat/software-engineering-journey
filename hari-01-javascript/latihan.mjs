export function buatPenghitung(awal = 0) {
  let nilai = awal;
  return {
    baca: () => nilai,
    tambah() {
      nilai += 1;
    },
    reset() {
      nilai = awal;
    },
  };
}
