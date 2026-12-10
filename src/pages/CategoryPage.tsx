import { useParams, Link } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { getByCategory } from '../data/articles'
import { categoryFallback } from '../data/pageMeta'
import { ArticleCard, Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { media } from '../data/site'
import NotFoundPage from './NotFoundPage'

export default function CategoryPage({ forcedSlug }: { forcedSlug?: string }) {
  const params = useParams()
  const slug = forcedSlug || params.category || ''
  const cat = getCategory(slug)
  const fb = categoryFallback[slug]
  const items = getByCategory(slug)

  if (!cat && !fb) {
    return <NotFoundPage />
  }

  const title = cat?.label || fb?.title || slug
  const description = cat?.description || fb?.description || ''
  const image = cat?.image || fb?.image || media('sitio-vista-aerea.webp')
  const kicker = fb?.kicker || 'Categoria'

  return (
    <div className="bg-white">
      <section className="border-b border-black/10">
        <div className="container-site py-6">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: title }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div className="pb-2">
              <p className="section-kicker mb-4">{kicker}</p>
              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[#101010] sm:text-5xl">{title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#444]">{description}</p>
            </div>
            <div className="overflow-hidden bg-[#eee]">
              <img src={image} alt={title} className="aspect-[16/10] w-full object-cover" loading="eager" decoding="async" width={576} height={1024} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-10">
        <SectionTitle title={items.length > 0 ? 'Publicações' : 'Publicações da categoria'} />
        {items.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => <ArticleCard key={a.id} article={a} />)}
          </div>
        ) : (
          <div className="border border-black/10 bg-[#FAFAFA] p-8">
            <p className="font-display text-2xl font-bold text-[#101010]">Em breve por aqui.</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-[#555]">
              Ainda não há publicações nesta categoria. Enquanto isso, siga a leitura do Borrego Rei em outras partes do portal.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/noticias/" className="bg-brand-green px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-greenLight">Ver publicações</Link>
              <Link to="/galeria/" className="border border-black/20 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#222] hover:border-brand-green hover:text-brand-green">Abrir galeria</Link>
              {slug === 'vendas' && (
                <a href="https://www.instagram.com/borregorei/" target="_blank" rel="noopener noreferrer" className="border border-black/20 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#222] hover:border-brand-green hover:text-brand-green">
                  Falar pelo Instagram
                </a>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
