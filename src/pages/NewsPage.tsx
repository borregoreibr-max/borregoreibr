import { Link } from 'react-router-dom'
import { articles } from '../data/articles'
import { ArticleRow, Breadcrumb, SectionTitle } from '../components/ArticleCard'

export default function NewsPage() {
  const list = articles.filter((a) => a.published)
  return (
    <div className="bg-white">
      <div className="container-site py-6">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Notícias' }]} />
        <div className="mt-6 max-w-3xl">
          <p className="section-kicker mb-4">Publicações</p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Últimas publicações</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#444]">Acompanhe as publicações do Borrego Rei sobre o criatório, o rebanho e o universo da ovinocultura.</p>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <SectionTitle title="Todas as publicações" />
            <div>{list.map((a) => <ArticleRow key={a.id} article={a} />)}</div>
          </div>
          <aside className="border-t border-black/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="section-kicker mb-4">Categorias</p>
            <ul className="space-y-3 text-sm font-semibold">
              {[
                { to: '/borrego-rei/', label: 'Borrego Rei' },
                { to: '/rebanho/', label: 'Meu rebanho' },
                { to: '/nascimentos/', label: 'Nascimentos' },
                { to: '/genetica/', label: 'Genética' },
                { to: '/manejo/', label: 'Manejo' },
                { to: '/ovinocultura/', label: 'Ovinocultura' },
                { to: '/vendas/', label: 'Vendas' },
                { to: '/galeria/', label: 'Galeria' },
              ].map((c) => (
                <li key={c.to}><Link to={c.to} className="text-[#252525] hover:text-brand-green hover:underline">{c.label}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  )
}
