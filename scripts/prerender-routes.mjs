import { mkdirSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const dist = resolve(root, 'dist')
const index = resolve(dist, 'index.html')
if (!existsSync(index)) {
  console.error('dist/index.html not found')
  process.exit(1)
}

const seoOut = resolve(root, '.seo-build')
try {
  await build({
    logLevel: 'warn',
    build: {
      ssr: resolve(root, 'src/data/seo.ts'),
      outDir: seoOut,
      emptyOutDir: true,
      minify: false,
      rollupOptions: { output: { entryFileNames: 'seo.mjs' } },
    },
  })
  const seoModule = await import(pathToFileURL(resolve(seoOut, 'seo.mjs')).href)
  const routes = seoModule.getRoutes()
  const siteUrl = seoModule.SITE_URL

  const paths = routes.map((r) => r.path)
  if (new Set(paths).size !== paths.length) {
    console.error('Duplicate route paths in src/data/seo.ts')
    process.exit(1)
  }
  const problems = []
  for (const r of routes) {
    if (!r.title || !r.description || !r.image || !r.canonical) {
      problems.push(`Incomplete metadata for ${r.path}`)
    }
    const mediaPath = new URL(r.image).pathname.replace(/^\/[^/]+\//, '')
    if (!existsSync(resolve(root, 'public', mediaPath))) {
      problems.push(`Missing media file for ${r.path}: ${mediaPath}`)
    }
    for (const ld of r.jsonLd) {
      if (!ld['@context'] || !ld['@type']) problems.push(`Invalid JSON-LD for ${r.path}`)
    }
  }
  if (problems.length) {
    console.error(problems.join('\n'))
    process.exit(1)
  }

  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

  const headFor = (r) => {
    const parts = []
    parts.push(`<title>${esc(r.title)}</title>`)
    parts.push(`<meta name="description" content="${esc(r.description)}" />`)
    parts.push(`<meta name="robots" content="${r.noindex ? 'noindex,follow' : 'index,follow'}" />`)
    if (r.canonical) parts.push(`<link rel="canonical" href="${esc(r.canonical)}" />`)
    parts.push(`<meta property="og:type" content="${r.ogType}" />`)
    parts.push('<meta property="og:site_name" content="Borrego Rei" />')
    parts.push('<meta property="og:locale" content="pt_BR" />')
    parts.push(`<meta property="og:title" content="${esc(r.title)}" />`)
    parts.push(`<meta property="og:description" content="${esc(r.description)}" />`)
    if (r.canonical) parts.push(`<meta property="og:url" content="${esc(r.canonical)}" />`)
    parts.push(`<meta property="og:image" content="${esc(r.image)}" />`)
    parts.push(`<meta property="og:image:alt" content="${esc(r.imageAlt)}" />`)
    parts.push('<meta name="twitter:card" content="summary_large_image" />')
    parts.push(`<meta name="twitter:title" content="${esc(r.title)}" />`)
    parts.push(`<meta name="twitter:description" content="${esc(r.description)}" />`)
    parts.push(`<meta name="twitter:image" content="${esc(r.image)}" />`)
    for (const ld of r.jsonLd) {
      const json = JSON.stringify(ld).replace(/</g, '\\u003c')
      parts.push(`<script type="application/ld+json">${json}</script>`)
    }
    return parts.join('\n    ')
  }

  const template = readFileSync(index, 'utf8')
    .replace(/\s*<title>[^<]*<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta property="og:[^>]*>/g, '')

  if (!template.includes('</head>')) {
    console.error('Template head not found')
    process.exit(1)
  }

  const inject = (head) => template.replace('</head>', `    ${head}\n  </head>`)

  for (const r of routes) {
    const html = inject(headFor(r))
    if (r.path === '/') {
      writeFileSync(index, html)
    } else {
      const dir = resolve(dist, r.path.replace(/^\//, ''))
      mkdirSync(dir, { recursive: true })
      writeFileSync(resolve(dir, 'index.html'), html)
    }
  }

  const notFoundHtml = inject(
    headFor({
      title: 'Página não encontrada | Borrego Rei',
      description: 'O conteúdo procurado não existe ou foi movido. Volte ao início do Borrego Rei.',
      image: `${siteUrl}/media/sitio-vista-aerea.webp`,
      imageAlt: 'Vista aérea do sítio Borrego Rei em Teresina, Piauí',
      ogType: 'website',
      canonical: undefined,
      noindex: true,
      jsonLd: [],
    }),
  )
  writeFileSync(resolve(dist, '404.html'), notFoundHtml)

  const sitemapUrls = routes.filter((r) => !r.noindex).map((r) => r.canonical)
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemapUrls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') +
    '\n</urlset>\n'
  writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)

  const robots =
    'User-agent: *\nAllow: /\n\n' + `Sitemap: ${siteUrl}/sitemap.xml\n`
  writeFileSync(resolve(dist, 'robots.txt'), robots)

  console.log(`Prerendered ${routes.length} routes with metadata + 404.html + sitemap.xml + robots.txt`)
} finally {
  rmSync(seoOut, { recursive: true, force: true })
}
