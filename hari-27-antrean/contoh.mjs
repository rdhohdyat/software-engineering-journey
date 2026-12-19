const cache = new Map([['warna','ungu']])
const antrean = [{id:1},{id:2},{id:1}]
console.log(cache.get('warna'), cache.get('warna'))
while (antrean.length) console.log(antrean.shift().id)
