function pertama<T>(data: readonly T[]): T | undefined {
  return data[0]
}
const awal = pertama(['ungu', 'merah'])
if (awal !== undefined) console.log(awal.toUpperCase())
console.log(pertama([]))
