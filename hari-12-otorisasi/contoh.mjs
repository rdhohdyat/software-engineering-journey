const valid = isi => typeof isi === 'string' && isi.trim().length > 0
const pemilik = (id, milik) => id === milik
console.log(valid('   '), pemilik(3, 3))
