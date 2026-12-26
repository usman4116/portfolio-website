import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { aliases, getPage } from './src/data/site.js'
import { metadata } from './scripts/metadata.mjs'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'portfolio-dev-pages',
      configureServer(server) {
        server.middlewares.use(async (request, response, next) => {
          const pathname = new URL(request.url, 'http://localhost').pathname
          const redirect = aliases[pathname.replace(/\/?$/, '/')]
          if (redirect) {
            response.writeHead(301, { Location: redirect })
            return response.end()
          }
          const page = getPage(pathname)
          if (!page || !['GET', 'HEAD'].includes(request.method)) return next()
          try {
            const shell = await readFile(new URL('./index.html', import.meta.url), 'utf8')
            const html = await server.transformIndexHtml(pathname, shell.replace('<!-- head -->', () => metadata(page)))
            response.setHeader('Content-Type', 'text/html; charset=utf-8')
            response.end(request.method === 'HEAD' ? undefined : html)
          } catch (error) {
            next(error)
          }
        })
      },
    },
  ],
})
