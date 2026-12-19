const key = id => ['produk', id]
console.log(JSON.stringify(key(2)) === JSON.stringify(key(3)))
