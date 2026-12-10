import { Link } from 'react-router-dom'
import type { Article } from '../data/articles'
import { thumbUrl } from '../data/site'

export function ArticleCard({ article, size = 'md' }: { article: Article; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <article className="group">
      <Link to={`/noticias/${article.slug}/`} className="block">
        <div className={`overflow-hidden bg-[#f2f2f2] ${size === 'lg' ? 'aspect-[16/10]' : size === 'md' ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
          <img
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
            width={576}
            height={1024}
          />
        </div>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-green">{article.categoryLabel}</p>
        <h3 className={`mt-2 font-display font-bold leading-tight tracking-tight text-[#101010] group-hover:text-brand-green ${
          size === 'lg' ? 'text-2xl sm:text-3xl lg:text-[2.1rem]' : size === 'md' ? 'text-xl' : 'text-base'
        }`}>
          {article.title}
        </h3>
        {size !== 'sm' && <p className="mt-2 text-sm leading-relaxed text-[#444] line-clamp-2">{article.subtitle}</p>}
      </Link>
    </article>
  )
}

export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group border-t border-black/10 py-4 first:border-t-0 first:pt-0">
      <Link to={`/noticias/${article.slug}/`} className="grid grid-cols-[100px_1fr] gap-4 sm:grid-cols-[132px_1fr]">
        <div className="aspect-[4/3] overflow-hidden bg-[#f2f2f2]">
          <img src={thumbUrl(article.image)} alt={article.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" decoding="async" width={320} height={320} />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-green">{article.categoryLabel}</p>
          <h3 className="mt-1 font-display text-lg font-bold leading-tight text-[#101010] group-hover:text-brand-green">{article.title}</h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-[#555] line-clamp-2 sm:block">{article.subtitle}</p>
        </div>
      </Link>
    </article>
  )
}

export function SectionTitle({ kicker, title, to, linkLabel = 'Ver tudo' }: { kicker?: string; title: string; to?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-black/10 pb-4">
      <div>
        {kicker && <p className="section-kicker mb-2">{kicker}</p>}
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#101010] sm:text-3xl">{title}</h2>
      </div>
      {to && <Link to={to} className="shrink-0 text-[12px] font-bold uppercase tracking-[0.12em] text-brand-green hover:underline">{linkLabel}</Link>}
    </div>
  )
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12px] text-[#666]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={`${it.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-[#AAA]">/</span>}
            {it.to ? <Link to={it.to} className="hover:text-brand-green hover:underline">{it.label}</Link> : <span className="text-[#333]">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
