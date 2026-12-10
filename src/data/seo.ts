import { articles } from './articles'
import { categoryMap } from './categories'
import { animals } from './animals'
import { galleryItems } from './gallery'
import { categoryFallback, herdSections, portalPages } from './pageMeta'
import { SITE, media } from './site'

export type JsonLd = Record<string, unknown>

export const SITE_URL = SITE.url

export type RouteMeta = {
  path: string
  title: string
  description: string
  image: string
  imageAlt: string
  ogType: 'website' | 'article'
  canonical: string
  noindex?: boolean
  jsonLd: JsonLd[]
}

const ORGANIZATION_ID = `${SITE.url}/#organizacao`
const WEBSITE_ID = `${SITE.url}/#site`

const abs = (path: string) => `${SITE.url}${path}`
const absMedia = (file: string) => `${SITE.origin}${media(file)}`

const organization: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: absMedia('logo-borrego-rei.webp') },
  sameAs: [SITE.instagram],
  description: SITE.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Teresina',
    addressRegion: 'PI',
    addressCountry: 'BR',
  },
}

const website: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  description: SITE.description,
  inLanguage: SITE.language,
  publisher: { '@id': ORGANIZATION_ID },
}

const breadcrumb = (items: { name: string; path?: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    ...(it.path ? { item: abs(it.path) } : {}),
  })),
})

const webPage = (opts: {
  name: string
  description: string
  url: string
  image?: string
  imageAlt?: string
  type?: string
}): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': opts.type || 'WebPage',
  name: opts.name,
  description: opts.description,
  url: opts.url,
  inLanguage: SITE.language,
  ...(opts.image
    ? {
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: opts.image,
          caption: opts.imageAlt || opts.name,
        },
      }
    : {}),
})

const portalImages: Record<string, { file: string; alt: string }> = {
  sobre: { file: 'rebanho.webp', alt: 'Rebanho do Borrego Rei em área externa' },
  contato: { file: 'sitio-vista-aerea-2.webp', alt: 'Vista aérea do sítio Borrego Rei' },
  estrutura: { file: 'sitio-area-verde.webp', alt: 'Área verde do sítio Borrego Rei' },
  noticias: { file: 'ovino-destaque.webp', alt: 'Ovino em destaque no Borrego Rei' },
  pesquisa: { file: 'sitio-vista-aerea.webp', alt: 'Vista aérea do sítio Borrego Rei em Teresina' },
}

const portalPageType: Record<string, string> = {
  sobre: 'AboutPage',
  contato: 'ContactPage',
}

function buildRoutes(): RouteMeta[] {
  const list: RouteMeta[] = []

  list.push({
    path: '/',
    title: 'Borrego Rei | Criação de Ovinos em Teresina - PI',
    description:
      'Borrego Rei — criação de ovinos em Teresina, Piauí. Conheça nosso rebanho, nossa estrutura e a essência da criação no campo.',
    image: absMedia('sitio-vista-aerea.webp'),
    imageAlt: 'Vista aérea do sítio Borrego Rei em Teresina, Piauí',
    ogType: 'website',
    canonical: `${SITE.url}/`,
    jsonLd: [website, organization],
  })

  for (const page of portalPages) {
    const img = portalImages[page.slug]
    const path = `/${page.slug}/`
    list.push({
      path,
      title: `${page.label} | Borrego Rei`,
      description: page.description,
      image: absMedia(img.file),
      imageAlt: img.alt,
      ogType: 'website',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([{ name: 'Início', path: '/' }, { name: page.label }]),
        webPage({
          name: page.label,
          description: page.description,
          url: abs(path),
          image: absMedia(img.file),
          imageAlt: img.alt,
          type: portalPageType[page.slug],
        }),
      ],
    })
  }

  const categoryRoutes = ['borrego-rei', 'nascimentos', 'genetica', 'manejo', 'ovinocultura', 'vendas']
  for (const slug of categoryRoutes) {
    const cat = categoryMap[slug]
    if (!cat) continue
    const fb = categoryFallback[slug]
    const title = cat.label || fb?.title || slug
    const description = cat.description || fb?.description || ''
    const image = cat.image || fb?.image || media('sitio-vista-aerea.webp')
    const path = `/${slug}/`
    list.push({
      path,
      title: `${title} | Borrego Rei`,
      description,
      image: `${SITE.origin}${image}`,
      imageAlt: title,
      ogType: 'website',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([{ name: 'Início', path: '/' }, { name: title }]),
        webPage({ name: title, description, url: abs(path), image: `${SITE.origin}${image}`, imageAlt: title, type: 'CollectionPage' }),
      ],
    })
  }

  list.push({
    path: '/rebanho/',
    title: 'Meu rebanho | Borrego Rei',
    description:
      'O rebanho do Borrego Rei é criado com acompanhamento diário, respeito e dedicação. Conheça mais sobre nossos ovinos e a rotina da criação.',
    image: absMedia('rebanho.webp'),
    imageAlt: 'Rebanho Borrego Rei em área externa',
    ogType: 'website',
    canonical: abs('/rebanho/'),
    jsonLd: [
      breadcrumb([{ name: 'Início', path: '/' }, { name: 'Meu rebanho' }]),
      webPage({
        name: 'Meu rebanho',
        description: 'O rebanho do Borrego Rei é criado com acompanhamento diário, respeito e dedicação. Conheça mais sobre nossos ovinos e a rotina da criação.',
        url: abs('/rebanho/'),
        image: absMedia('rebanho.webp'),
        imageAlt: 'Rebanho Borrego Rei em área externa',
        type: 'CollectionPage',
      }),
    ],
  })

  for (const [seg, section] of Object.entries(herdSections)) {
    const path = `/rebanho/${seg}/`
    list.push({
      path,
      title: `${section.title} | Borrego Rei`,
      description: section.desc,
      image: `${SITE.origin}${section.image}`,
      imageAlt: section.title,
      ogType: 'website',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([{ name: 'Início', path: '/' }, { name: 'Meu rebanho', path: '/rebanho/' }, { name: section.title }]),
        webPage({ name: section.title, description: section.desc, url: abs(path), image: `${SITE.origin}${section.image}`, imageAlt: section.title, type: 'CollectionPage' }),
      ],
    })
  }

  for (const animal of animals.filter((a) => a.published)) {
    const path = `/rebanho/${animal.category}/${animal.slug}/`
    const section = herdSections[animal.category]
    const description = animal.history || `${animal.name}: perfil do animal no rebanho do Borrego Rei.`
    list.push({
      path,
      title: `${animal.name} | Borrego Rei`,
      description,
      image: `${SITE.origin}${animal.image}`,
      imageAlt: animal.name,
      ogType: 'article',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Meu rebanho', path: '/rebanho/' },
          { name: section?.title || animal.category, path: `/rebanho/${animal.category}/` },
          { name: animal.name },
        ]),
        webPage({ name: animal.name, description, url: abs(path), image: `${SITE.origin}${animal.image}`, imageAlt: animal.name }),
      ],
    })
  }

  list.push({
    path: '/galeria/',
    title: 'Galeria | Borrego Rei',
    description: 'Registros reais do sítio, do rebanho e da rotina da criação no Borrego Rei.',
    image: absMedia('sitio-area-verde.webp'),
    imageAlt: 'Área verde do sítio Borrego Rei',
    ogType: 'website',
    canonical: abs('/galeria/'),
    jsonLd: [
      breadcrumb([{ name: 'Início', path: '/' }, { name: 'Galeria' }]),
      webPage({
        name: 'Galeria',
        description: 'Registros reais do sítio, do rebanho e da rotina da criação no Borrego Rei.',
        url: abs('/galeria/'),
        image: absMedia('sitio-area-verde.webp'),
        imageAlt: 'Área verde do sítio Borrego Rei',
        type: 'CollectionPage',
      }),
    ],
  })

  for (const article of articles.filter((a) => a.published)) {
    const path = `/noticias/${article.slug}/`
    const image = `${SITE.origin}${article.image}`
    const articleLd: JsonLd = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
      headline: article.title,
      description: article.subtitle,
      image: [image],
      inLanguage: SITE.language,
      publisher: { '@id': ORGANIZATION_ID },
      ...(article.author ? { author: { '@type': 'Person', name: article.author } } : {}),
      ...(article.date && /^\d{4}-\d{2}-\d{2}/.test(article.date) ? { datePublished: article.date } : {}),
    }
    list.push({
      path,
      title: `${article.title} | Borrego Rei`,
      description: article.subtitle,
      image,
      imageAlt: article.imageAlt,
      ogType: 'article',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Notícias', path: '/noticias/' },
          { name: article.title },
        ]),
        articleLd,
      ],
    })
  }

  for (const item of galleryItems) {
    const path = `/galeria/${item.slug}/`
    const image = `${SITE.origin}${item.src}`
    list.push({
      path,
      title: `${item.caption} | Galeria Borrego Rei`,
      description: item.alt,
      image,
      imageAlt: item.alt,
      ogType: 'website',
      canonical: abs(path),
      jsonLd: [
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Galeria', path: '/galeria/' },
          { name: item.caption },
        ]),
        webPage({ name: item.caption, description: item.alt, url: abs(path), image, imageAlt: item.alt }),
      ],
    })
  }

  const legacyGallery = ['manejo-do-rebanho', 'ovino-no-gramado']
  for (const slug of legacyGallery) {
    const path = `/galeria/${slug}/`
    list.push({
      path,
      title: 'Galeria | Borrego Rei',
      description: 'Registros reais do sítio, do rebanho e da rotina da criação no Borrego Rei.',
      image: absMedia('sitio-area-verde.webp'),
      imageAlt: 'Área verde do sítio Borrego Rei',
      ogType: 'website',
      canonical: abs('/galeria/'),
      noindex: true,
      jsonLd: [],
    })
  }

  return list
}

const routes: RouteMeta[] = buildRoutes()

export const getRoutes = (): RouteMeta[] => routes

export const resolveRoute = (pathname: string): RouteMeta | undefined => {
  let p = pathname || '/'
  if (!p.startsWith('/')) p = `/${p}`
  if (p.length > 1 && !p.endsWith('/')) p += '/'
  return routes.find((r) => r.path === p)
}
