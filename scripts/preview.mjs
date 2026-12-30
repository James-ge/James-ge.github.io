// 静态预览服务器：服务 `npm run docs:build` 的产物（docs/.vuepress/dist）
// 只用 Node.js 内置模块，无额外依赖。用法：npm run docs:preview（默认端口 4173，可用 PORT 覆盖）
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../docs/.vuepress/dist', import.meta.url))
const port = Number(process.env.PORT) || 4173
const host = process.env.HOST || '0.0.0.0'

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
}

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const clean = normalize(decoded).replace(/^(\.\.[/\\])+/, '')
  let file = join(root, clean)
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file) && !extname(file) && existsSync(`${file}.html`)) file = `${file}.html`
  return file
}

const server = createServer((req, res) => {
  const file = resolveFile(req.url || '/')
  if (!existsSync(file)) {
    const notFound = join(root, '404.html')
    res.writeHead(404, { 'Content-Type': mime['.html'] })
    if (existsSync(notFound)) createReadStream(notFound).pipe(res)
    else res.end('404 Not Found')
    return
  }
  res.writeHead(200, {
    'Content-Type': mime[extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  })
  createReadStream(file).pipe(res)
})

server.listen(port, host, () => {
  console.log(`Preview running at http://${host}:${port}/ (serving ${root})`)
})
