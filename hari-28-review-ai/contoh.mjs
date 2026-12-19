const data = [0, null, false, undefined, '', 3]
console.log(data.map(x => [x, Boolean(x)]))
