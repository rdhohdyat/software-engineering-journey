import { createServer } from 'node:http'
const server = createServer((req, res) => {
  const ok = req.url === '/sehat'
  res.writeHead(ok ? 200 : 404, { 'Content-Type': 'text/plain' })
  res.end(ok ? 'OK' : 'Tidak ditemukan')
})
server.listen(0, '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + server.address().port
  console.log(url + '/sehat', url + '/asing', 'Hentikan dengan Ctrl+C')
})
