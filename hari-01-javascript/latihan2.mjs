export function buatReservasi(kapasitas) {
  let sisaKursi = kapasitas;

  return {
    sisa() {
      return sisaKursi;
    },

    pesan(jumlah) {
      if (!(jumlah > 0 && jumlah <= sisaKursi)) return false;

      sisaKursi -= jumlah;
      return true;
    },

    batalkan(jumlah) {
      if (!(jumlah > 0 && sisaKursi + jumlah <= kapasitas)) return false;

      sisaKursi += jumlah;
      return true;
    },

    reset() {
      sisaKursi = kapasitas;},
  };
}
