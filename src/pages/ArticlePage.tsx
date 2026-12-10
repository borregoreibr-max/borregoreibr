import { useParams, Link } from 'react-router-dom'
import { getArticle, getRelated } from '../data/articles'
import { Breadcrumb, ArticleRow } from '../components/ArticleCard'
import { SITE } from '../data/site'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticle(slug)

  if (!article) {
    return (
      <div className="container-site py-16">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Notícias', to: '/noticias/' }, { label: 'Publicação não encontrada' }]} />
        <h1 className="mt-6 font-display text-4xl font-bold">Publicação não encontrada</h1>
        <p className="mt-4 text-[#555]">Esta publicação não existe ou não está disponível.</p>
        <Link to="/noticias/" className="mt-6 inline-block font-semibold text-brand-green hover:underline">Ver todas as publicações</Link>
      </div>
    )
  }

  const related = getRelated(article.slug, article.category)
  const shareUrl = new URL(`${import.meta.env.BASE_URL}noticias/${article.slug}/`, window.location.origin).href
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(article.title + ' - ' + shareUrl)}`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('Link copiado.')
    } catch {
      window.prompt('Copie o link:', shareUrl)
    }
  }

  return (
    <div className="bg-white">
      <article className="container-site py-6 sm:py-8">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: article.categoryLabel, to: `/${article.category}/` }, { label: article.title }]} />

        <div className="mx-auto mt-6 grid max-w-none gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <p className="section-kicker mb-4">{article.categoryLabel}</p>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#101010] sm:text-5xl">{article.title}</h1>
            <p className="mt-5 max-w-3xl text-xl leading-relaxed text-[#3F3F3F]">{article.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-black/10 py-3 text-[13px] text-[#666]">
              {article.author ? (
                <span>Por <strong className="text-[#222]">{article.author}</strong></span>
              ) : (
                <span><strong className="text-[#222]">{SITE.name}</strong></span>
              )}
              {article.date && <span>{article.date}</span>}
              <span className="ml-auto flex items-center gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-green hover:underline">WhatsApp</a>
                <button onClick={copyLink} className="font-semibold text-brand-green hover:underline">Copiar link</button>
              </span>
            </div>

            <figure className="mt-6">
              <img src={article.image} alt={article.imageAlt} className="w-full bg-[#eee] object-cover" loading="eager" decoding="async" width={576} height={1024} />
              {article.imageCaption && <figcaption className="mt-2 text-sm text-[#666]">{article.imageCaption}</figcaption>}
            </figure>

            <div className="mt-8 max-w-3xl space-y-5 text-[18px] leading-[1.85] text-[#2A2A2A]">
              {article.content.map((p, i) => <p key={i}>{p}</p>)}
            </div>

            <div className="mt-10 border-t border-black/10 pt-6">
              <p className="text-sm text-[#555]">Acompanhe o Borrego Rei no Instagram: <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-green hover:underline">{SITE.instagramHandle}</a></p>
            </div>
          </div>

          <aside className="lg:border-l lg:border-black/10 lg:pl-8">
            <p className="section-kicker mb-4">Leia também</p>
            <div>
              {related.map((a) => <ArticleRow key={a.id} article={a} />)}
            </div>
          </aside>
        </div>
      </article>
    </div>
  )
}
