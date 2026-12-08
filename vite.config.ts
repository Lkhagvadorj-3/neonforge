import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const emailOk = (value: unknown): value is string => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

// Dev-only stand-in for the Worker's /api routes. The production build uses the
// Cloudflare plugin and the real Hono worker in src/worker/index.ts.
function devApi(): Plugin {
  return {
    name: 'neonforge-dev-api',
    configureServer(server) {
      server.middlewares.use('/api', (req, res) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify(body))
        }

        if (req.method === 'GET' && req.url === '/health') return send(200, { ok: true })
        if (req.method !== 'POST') return send(404, { error: 'Not found.' })

        let raw = ''
        req.on('data', (chunk) => {
          raw += String(chunk)
        })
        req.on('end', () => {
          let body: { email?: unknown; items?: unknown }
          try {
            body = JSON.parse(raw) as { email?: unknown; items?: unknown }
          } catch {
            return send(400, { error: 'Invalid JSON.' })
          }

          if (req.url === '/orders') {
            if (!emailOk(body.email)) return send(400, { error: 'Enter a valid email address.' })
            if (!Array.isArray(body.items) || !body.items.length || body.items.length > 100) return send(400, { error: 'Add between 1 and 100 units to your manifest.' })
            const items = body.items as { id?: unknown; quantity?: unknown }[]
            if (items.some((item) => !item || typeof item.id !== 'string' || !Number.isInteger(item.quantity) || (item.quantity as number) < 1 || (item.quantity as number) > 99)) {
              return send(400, { error: 'Check the units in your manifest.' })
            }
            return send(200, { demo: true, reference: `NF-${Date.now().toString(36).toUpperCase().slice(-6)}` })
          }

          if (req.url === '/newsletter') {
            if (!emailOk(body.email)) return send(400, { error: 'Enter a valid email address.' })
            return send(200, { ok: true, demo: true })
          }

          return send(404, { error: 'Not found.' })
        })
      })
    },
  }
}

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [devApi()])],
  server: { host: '127.0.0.1', port: 5173 },
}))
