import { createServer } from 'node:http'
import { readFile, realpath, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
const root = await realpath(resolve(process.argv[2] || 'playground-dist'))
const port = Number(process.argv[3] || 8788)
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}
createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://127.0.0.1:${port}`)
    let target = resolve(root, `.${decodeURIComponent(url.pathname)}`)
    if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html')
    target = await realpath(target)
    if (!target.startsWith(`${root}${sep}`)) {
      response.writeHead(403)
      response.end()
      return
    }
    response.setHeader('Content-Type', mime[extname(target)] || 'application/octet-stream')
    response.end(await readFile(target))
  } catch {
    response.writeHead(404)
    response.end('Not found')
  }
}).listen(port, '127.0.0.1', () =>
  console.log(`Local static preview: http://127.0.0.1:${port}/ (${root})`),
)
