import { articles, type Article } from '../data/articles'
import { animals, type Animal } from '../data/animals'
import { galleryItems, type GalleryItem } from '../data/gallery'
import { categoryMap } from '../data/categories'
import { portalPages } from '../data/pageMeta'
import type { Category } from '../data/site'

export const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokens = (query: string): string[] => normalize(query).split(' ').filter(Boolean)

const matchesAll = (haystack: string, queryTokens: string[]): boolean =>
  queryTokens.every((t) => haystack.includes(t))

const scoreText = (haystack: string, query: string, queryTokens: string[], weight: number): number => {
  if (!matchesAll(haystack, queryTokens)) return 0
  let score = weight
  if (haystack === query) score += weight
  else if (haystack.startsWith(query)) score += Math.round(weight * 0.5)
  return score
}

export type SearchResults = {
  cats: Category[]
  arts: Article[]
  photos: GalleryItem[]
  animals: Animal[]
  pages: { slug: string; label: string; description: string; score: number }[]
}

export function searchAll(rawQuery: string): SearchResults {
  const query = normalize(rawQuery)
  const queryTokens = tokens(rawQuery)
  const empty: SearchResults = { cats: [], arts: [], photos: [], animals: [], pages: [] }
  if (!query || queryTokens.length === 0) return empty

  const cats = categoryMap
    ? Object.values(categoryMap)
        .map((c) => ({
          c,
          score:
            scoreText(normalize(c.label), query, queryTokens, 8) +
            scoreText(normalize(c.slug), query, queryTokens, 4) +
            scoreText(normalize(c.description), query, queryTokens, 3),
        }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((r) => r.c)
    : []

  const arts = articles
    .filter((a) => a.published)
    .map((a) => ({
      a,
      score:
        scoreText(normalize(a.title), query, queryTokens, 10) +
        scoreText(normalize(a.subtitle), query, queryTokens, 5) +
        scoreText(normalize(a.categoryLabel), query, queryTokens, 4) +
        scoreText(normalize(a.slug), query, queryTokens, 4) +
        (matchesAll(normalize(a.content.join(' ')), queryTokens) ? 2 : 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.a)

  const photos = galleryItems
    .map((g) => ({
      g,
      score:
        scoreText(normalize(g.caption), query, queryTokens, 7) +
        scoreText(normalize(g.category), query, queryTokens, 4) +
        scoreText(normalize(g.alt), query, queryTokens, 3) +
        scoreText(normalize(g.slug), query, queryTokens, 3),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.g)

  const animalsFound = animals
    .filter((a) => a.published)
    .map((a) => ({
      a,
      score:
        scoreText(normalize(a.name), query, queryTokens, 10) +
        scoreText(normalize(a.identification || ''), query, queryTokens, 6) +
        scoreText(normalize(a.breed || ''), query, queryTokens, 5) +
        scoreText(normalize(a.lineage || ''), query, queryTokens, 5) +
        scoreText(normalize((a.characteristics || []).join(' ')), query, queryTokens, 4) +
        scoreText(normalize(a.history || ''), query, queryTokens, 3) +
        scoreText(normalize(a.category), query, queryTokens, 3),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.a)

  const pages = portalPages
    .map((p) => ({
      p,
      score:
        scoreText(normalize(p.label), query, queryTokens, 8) +
        scoreText(normalize(p.slug), query, queryTokens, 4) +
        scoreText(normalize(p.description), query, queryTokens, 3),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => ({ slug: r.p.slug, label: r.p.label, description: r.p.description, score: r.score }))

  return { cats, arts, photos, animals: animalsFound, pages }
}
