// Kode ini sudah benar. TODO Kurangi percabangan bersarang.
export function tiket(usia, anggota) {
  if (usia >= 6) {
    if (anggota) { return 15 }
    else { return 20 }
  } else { return 0 }
}
