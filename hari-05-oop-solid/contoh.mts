interface Pencetak { cetak(teks: string): void }
function lapor(p: Pencetak) { p.cetak('Siap') }
lapor({ cetak: teks => console.log(teks) })
