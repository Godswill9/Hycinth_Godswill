// Production server (Render web service): serves the prerendered site from dist/ and POST /api/contact.
// Run with `npm start` after `npm run build`; needs Node >= 22.6 for --experimental-strip-types.
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import handler from './api/contact.ts'

const root = path.resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8', '.json': 'application/json',
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    if (url.pathname === '/api/contact') {
      return handler(req, res).catch((err) => {
        console.error('contact: unhandled', err)
        if (!res.headersSent) res.writeHead(500).end()
      })
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()

    try {
      let file = path.join(root, decodeURIComponent(url.pathname))
      // refuse anything that resolves outside dist/ (e.g. /../package.json)
      if (file !== root && !file.startsWith(root + path.sep)) return res.writeHead(400).end()
      if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html')
      const body = await fs.readFile(file)
      res.writeHead(200, {
        'Content-Type': types[path.extname(file)] ?? 'application/octet-stream',
        // hashed build files never change; everything else is revalidated
        'Cache-Control': url.pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      })
      res.end(req.method === 'HEAD' ? undefined : body)
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found')
    }
  })
  .listen(process.env.PORT || 3000, () => console.log(`listening on ${process.env.PORT || 3000}`))
