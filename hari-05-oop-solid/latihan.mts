export interface Pencatat { tulis(teks: string): void }
export class Penyapa {
  // TODO Simpan dependensi sebagai properti kelas biasa.
  constructor(pencatat: Pencatat) {}
  sapa(nama: string) {}
}
