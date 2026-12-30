import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  DEFAULT_IMAGE_ALT,
  DEFAULT_OG_IMAGE,
  PRERENDER_ROUTES,
  canonicalFor,
  fullTitleFor,
  getPageMeta,
  jsonLdForRoute,
} from '../src/seo/site.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const dist = path.join(root, 'dist')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function upsertMeta(html, attr, key, value) {
  const pattern = new RegExp(`<meta[^>]*${attr}=["']${key}["'][^>]*>`, 'i')
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function applyHead(html, pathname) {
  const meta = getPageMeta(pathname === '/404' ? '/404' : pathname)
  const title = fullTitleFor(meta)
  const canonical = pathname === '/404' ? `${canonicalFor('/')}` : canonicalFor(pathname)
  const robots = meta.noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  let next = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  next = upsertMeta(next, 'name', 'description', meta.description)
  next = upsertMeta(next, 'name', 'robots', robots)
  next = upsertMeta(next, 'property', 'og:title', title)
  next = upsertMeta(next, 'property', 'og:description', meta.description)
  next = upsertMeta(next, 'property', 'og:url', canonical)
  next = upsertMeta(next, 'property', 'og:type', 'website')
  next = upsertMeta(next, 'property', 'og:image', DEFAULT_OG_IMAGE)
  next = upsertMeta(next, 'property', 'og:image:alt', DEFAULT_IMAGE_ALT)
  next = upsertMeta(next, 'name', 'twitter:title', title)
  next = upsertMeta(next, 'name', 'twitter:description', meta.description)
  next = upsertMeta(next, 'name', 'twitter:image', DEFAULT_OG_IMAGE)
  next = upsertMeta(next, 'name', 'twitter:image:alt', DEFAULT_IMAGE_ALT)

  if (/<link rel="canonical"[^>]*>/i.test(next)) {
    next = next.replace(
      /<link rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${canonical}" />`
    )
  } else {
    next = next.replace('</head>', `    <link rel="canonical" href="${canonical}" />\n  </head>`)
  }

  const blocks = jsonLdForRoute(pathname)
  for (const block of blocks) {
    const script = `<script type="application/ld+json" id="${block.id}">${JSON.stringify(block.data)}</script>`
    if (next.includes(`id="${block.id}"`)) {
      next = next.replace(
        new RegExp(`<script type="application/ld\\+json" id="${block.id}">[\\s\\S]*?<\\/script>`),
        script
      )
    } else {
      next = next.replace('</head>', `    ${script}\n  </head>`)
    }
  }

  return next
}

function injectApp(template, appHtml) {
  if (template.includes('<div id="root"></div>')) {
    return template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  }
  return template.replace(/<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`)
}

function outputPaths(route) {
  if (route === '/') return [path.join(dist, 'index.html')]
  if (route === '/404') return [path.join(dist, '404.html')]
  const clean = route.replace(/^\//, '')
  return [path.join(dist, `${clean}.html`), path.join(dist, clean, 'index.html')]
}

function writeRoute(route, html) {
  for (const file of outputPaths(route)) {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
  }
}

function assertJsonLd(html, route) {
  const matches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  if (matches.length === 0) {
    throw new Error(`No JSON-LD found in prerendered ${route}`)
  }
  for (const match of matches) {
    JSON.parse(match[1])
  }
}

async function prerender() {
  const templatePath = path.join(dist, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html is missing. Run vite build first.')
  }

  const template = fs.readFileSync(templatePath, 'utf8')
  const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
  if (!fs.existsSync(ssrEntry)) {
    throw new Error('dist-ssr/entry-server.js is missing. Run the SSR build first.')
  }

  const { render } = await import(ssrEntry)
  const routes = [...PRERENDER_ROUTES, '/404']

  for (const route of routes) {
    const renderPath = route === '/404' ? '/this-page-does-not-exist' : route
    const appHtml = render(renderPath)
    if (!appHtml || !appHtml.includes('<h1')) {
      throw new Error(`Prerendered HTML for ${route} is missing an H1`)
    }
    const html = injectApp(applyHead(template, route), appHtml)
    assertJsonLd(html, route)
    writeRoute(route, html)
    console.log(`prerendered ${route}`)
  }
}

prerender().catch((error) => {
  console.error(error)
  process.exit(1)
})
