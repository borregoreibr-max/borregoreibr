import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { resolveRoute } from '../data/seo'

const setMetaName = (name: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.content = content
}

const setMetaProperty = (property: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.content = content
}

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

export default function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = resolveRoute(pathname)
    if (!meta) {
      document.title = 'Página não encontrada | Borrego Rei'
      setMetaName('robots', 'noindex,follow')
      return
    }

    document.title = meta.title
    setMetaName('description', meta.description)
    setMetaName('robots', meta.noindex ? 'noindex,follow' : 'index,follow')
    if (meta.canonical) setCanonical(meta.canonical)

    setMetaProperty('og:type', meta.ogType)
    setMetaProperty('og:site_name', 'Borrego Rei')
    setMetaProperty('og:locale', 'pt_BR')
    setMetaProperty('og:title', meta.title)
    setMetaProperty('og:description', meta.description)
    if (meta.canonical) setMetaProperty('og:url', meta.canonical)
    setMetaProperty('og:image', meta.image)
    setMetaProperty('og:image:alt', meta.imageAlt)

    setMetaName('twitter:card', 'summary_large_image')
    setMetaName('twitter:title', meta.title)
    setMetaName('twitter:description', meta.description)
    setMetaName('twitter:image', meta.image)
  }, [pathname])
}
