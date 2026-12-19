let nama = 'luar'
{
  let nama = 'dalam'
  console.log(nama)
}
console.log(nama)

function buatSalam(awalan) {
  return namaOrang => awalan + ', ' + namaOrang
}
const sapa = buatSalam('Halo')
console.log(sapa('Dina'))
