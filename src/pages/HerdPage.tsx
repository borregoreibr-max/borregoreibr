import { Link } from 'react-router-dom'
import { Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { media } from '../data/site'
import { articles } from '../data/articles'

export default function HerdPage() {
  const herdArticles = articles.filter((a) => a.published && (a.category === 'rebanho' || a.slug.includes('rebanho')))
  return (
    <div className="bg-white">
      <section className="border-b border-black/10">
        <div className="container-site py-6">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu rebanho' }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="section-kicker mb-4">Borrego Rei</p>
              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Meu rebanho</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#444]">
                O rebanho do Borrego Rei é criado com acompanhamento diário, respeito e dedicação. Conheça mais sobre nossos ovinos e a rotina da criação.
              </p>
            </div>
            <img src={media('rebanho.webp')} alt="Rebanho Borrego Rei em área externa" className="aspect-[16/10] w-full bg-[#eee] object-cover" loading="eager" decoding="async" width={576} height={1024} />
          </div>
        </div>
      </section>

      <section className="container-site py-10">
        <SectionTitle title="Categorias do rebanho" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { to: '/rebanho/reprodutores/', title: 'Reprodutores', img: media('ovino-destaque.webp'), text: 'Espaço reservado para apresentação dos reprodutores do criatório.' },
            { to: '/rebanho/matrizes/', title: 'Matrizes', img: media('rebanho.webp'), text: 'Espaço reservado para apresentação das matrizes do rebanho.' },
            { to: '/rebanho/borregos/', title: 'Borregos', img: media('ovino-descansando.webp'), text: 'Acompanhamento dos borregos e do desenvolvimento do rebanho.' },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group border border-black/10">
              <div className="overflow-hidden bg-[#eee]">
                <img src={c.img} alt={c.title} className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" decoding="async" width={576} height={1024} />
              </div>
              <div className="p-5">
                <h2 className="font-display text-2xl font-bold text-[#101010] group-hover:text-brand-green">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">{c.text}</p>
              </div>
            </Link>
          ))}
        </div>

        {herdArticles.length > 0 && (
          <div className="mt-12">
            <SectionTitle kicker="Publicações" title="Sobre o rebanho" to="/noticias/" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {herdArticles.map((a) => (
                <article key={a.id} className="group">
                  <Link to={`/noticias/${a.slug}/`}>
                    <img src={a.image} alt={a.imageAlt} className="aspect-[4/3] w-full object-cover bg-[#eee]" loading="lazy" decoding="async" width={576} height={1024} />
                    <h3 className="mt-3 font-display text-xl font-bold group-hover:text-brand-green">{a.title}</h3>
                    <p className="mt-2 text-sm text-[#555] line-clamp-2">{a.subtitle}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
