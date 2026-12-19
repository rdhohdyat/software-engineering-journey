const data = ['A', 'B', 'A']
const indeks = new Map<string, number>()
data.forEach((nilai, i) => indeks.set(nilai, i))
console.log(data.length, new Set(data).size, indeks.size)
console.log(indeks.get('A'))
