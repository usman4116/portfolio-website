import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { build, loadEnv } from 'vite'
import { aliases, routes } from '../src/data/site.js'
import { metadata } from './metadata.mjs'

const productionOrigin = process.env.VERCEL_ENV === 'production' ? 'https://www.usmanfarhan.com' : ''
const value = process.env.SITE_ORIGIN || loadEnv('production', process.cwd(), 'SITE_').SITE_ORIGIN || productionOrigin
let origin = ''
if (value) {
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_ORIGIN must be a verified HTTPS origin with no path, credentials, or query.')
  }
  origin = url.origin
}

const buildDir = new URL('../dist/', import.meta.url)
const renderDir = new URL('../.prerender/', import.meta.url)

try {
  await build({
    configFile: false,
    oxc: { jsx: { runtime: 'automatic' } },
    build: { ssr: 'src/entry-server.jsx', outDir: '.prerender', copyPublicDir: false },
  })
  const { render } = await import(new URL('entry-server.js', renderDir))
  const template = await readFile(new URL('index.html', buildDir), 'utf8')
  for (const page of routes) {
    const dir = new URL('.' + page.path, buildDir)
    await mkdir(dir, { recursive: true })
    const html = template.replace('<!-- head -->', () => metadata(page, origin))
      .replace('<div id="root"></div>', () => '<div id="root">' + render(page) + '</div>')
    await writeFile(new URL('index.html', dir), html)
  }
  const redirects = Object.entries(aliases)
  for (const [from, to] of redirects) {
    const dir = new URL('.' + from, buildDir)
    await mkdir(dir, { recursive: true })
    await writeFile(new URL('index.html', dir), '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' + to + '"><title>Page moved</title><p><a href="' + to + '">Continue to project</a></p>')
  }
  await writeFile(new URL('_redirects', buildDir), redirects.map(([from, to]) => from + ' ' + to + ' 301!').join('\n') + '\n')
  await writeFile(new URL('robots.txt', buildDir), origin ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n')
  if (origin) {
    const urls = routes.map(page => '  <url><loc>' + origin + page.path + '</loc></url>').join('\n')
    await writeFile(new URL('sitemap.xml', buildDir), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n')
  }
  console.log('Generated ' + routes.length + ' static pages.')
} finally {
  await rm(renderDir, { recursive: true, force: true })
}
