// Contoh kecil cara menjelaskan keputusan yang berbeda dari soal.
function terbesar(data) {
  // Tanpa nilai, tidak ada maksimum yang bermakna.
  if (data.length === 0) return null
  return data.reduce((a,b) => a > b ? a : b)
}
console.log(terbesar([]), terbesar([-2, -1]))
