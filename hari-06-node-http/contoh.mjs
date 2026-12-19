import { createServer } from 'node:http'
const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('halo')
})
server.listen(0, '127.0.0.1', async () => {
  try {
    const r = await fetch('http://127.0.0.1:' + server.address().port)
    console.log(r.status, await r.text())
  } finally { server.close() }
})
