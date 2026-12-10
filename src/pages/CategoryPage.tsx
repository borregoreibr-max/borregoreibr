import { useParams, Link } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { getByCategory } from '../data/articles'
import { ArticleCard, Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { media } from '../data/site'

const fallback: Record<string, { title: string; description: string; image: string; kicker: string }> = {
  nascimentos: { title: 'Nascimentos', description: 'Acompanhe os nascimentos e a renovação do nosso rebanho. Em breve novas publicações desta categoria.', image: media('ovino-descansando.webp'), kicker: 'Borrego Rei' },
  genetica: { title: 'Genética', description: 'Seleção, características e evolução do rebanho. Em breve novas publicações desta categoria.', image: media('ovino-destaque.webp'), kicker: 'Borrego Rei' },
  ovinocultura: { title: 'Ovinocultura', description: 'Conteúdo sobre o universo da criação de ovinos. Em breve novas publicações desta categoria.', image: media('rebanho.webp'), kicker: 'Universo ovino' },
  vendas: { title: 'Animais disponíveis', description: 'Para informações sobre disponibilidade de animais, entre em contato pelo Instagram do Borrego Rei. Quando houver animais divulgados, eles aparecerão aqui.', image: media('ovino-destaque.webp'), kicker: 'Borrego Rei' },
  'borrego-rei': { title: 'Borrego Rei', description: 'A história, a essência e o dia a dia do nosso criatório em Teresina, Piauí.', image: media('sitio-vista-aerea.webp'), kicker: 'O criatório' },
  manejo: { title: 'Manejo', description: 'Rotina, alimentação e cuidados com os ovinos no Borrego Rei.', image: media('alimentacao.webp'), kicker: 'Rotina' },
}

export default function CategoryPage({ forcedSlug }: { forcedSlug?: string }) {
  const params = useParams()
  const slug = forcedSlug || params.category || ''
  const cat = getCategory(slug)
  const fb = fallback[slug]
  const items = getByCategory(slug)

  if (!cat && !fb) {
    return (
      <div className="container-site py-16">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Página não encontrada' }]} />
        <h1 className="mt-6 font-display text-4xl font-bold">Categoria não encontrada</h1>
        <p className="mt-4 text-[#555]">A categoria que você procurou não existe.</p>
        <Link to="/" className="mt-6 inline-block text-brand-green font-semibold hover:underline">Voltar ao início</Link>
      </div>
    )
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
              Ainda não há publicações nesta categoria. Assim que o Borrego Rei divulgar novidades, elas aparecerão nesta página.
            </p>
            {slug === 'vendas' && (
              <a href="https://www.instagram.com/borregorei/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex bg-brand-green px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-greenLight">
                Falar pelo Instagram
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
