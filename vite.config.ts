import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createReadStream, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Private, loopback-only development preview. Never emitted to dist.
const fontPath = fileURLToPath(new URL('./DingTalk JinBuTi.ttf', import.meta.url))
export default defineConfig({
  base: './',
  build: { outDir: 'playground-dist' },
  plugins: [
    vue(),
    {
      name: 'summit-private-font-preview',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use('/__local-fonts/dingtalk.ttf', (req, res) => {
          const peer = req.socket.remoteAddress
          if (
            !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(peer || '') ||
            !existsSync(fontPath)
          ) {
            res.statusCode = 404
            res.end()
            return
          }
          res.setHeader('Content-Type', 'font/ttf')
          res.setHeader('Cache-Control', 'no-store')
          createReadStream(fontPath).pipe(res)
        })
      },
    },
  ],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
})
