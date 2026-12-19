const sumber = ['a','b']
for (const teks of ['{"jumlah":2}','{"jumlah":9}']) {
  console.log(JSON.parse(teks).jumlah === sumber.length)
}
