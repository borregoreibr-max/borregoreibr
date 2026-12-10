import { Link, useSearchParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { articles } from '../data/articles'
import { categories } from '../data/site'
import { galleryItems } from '../data/gallery'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const qParam = params.get('q') || ''
  const [value, setValue] = useState(qParam)

  const q = qParam.trim().toLowerCase()

  const results = useMemo(() => {
    if (!q) return { arts: [], cats: [], photos: [] }
    const arts = articles.filter((a) => a.published && [a.title, a.subtitle, a.categoryLabel, ...a.content].join(' ').toLowerCase().includes(q))
    const cats = categories.filter((c) => [c.label, c.description].join(' ').toLowerCase().includes(q))
    const photos = galleryItems.filter((g) => [g.caption, g.alt, g.category].join(' ').toLowerCase().includes(q))
    return { arts, cats, photos }
  }, [q])

  const total = results.arts.length + results.cats.length + results.photos.length

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const term = value.trim()
    setParams(term ? { q: term } : {})
  }

  return (
    <div className="bg-white">
      <div className="container-site py-6">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Pesquisa' }]} />
        <div className="mt-6 max-w-3xl">
          <p className="section-kicker mb-4">Pesquisa</p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Buscar no portal</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#444]">Pesquise publicações, categorias e registros do Borrego Rei.</p>
          <form onSubmit={submit} className="mt-6 flex border border-black/15">
            <label htmlFor="q" className="sr-only">Pesquisar</label>
            <input id="q" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Ex.: rebanho, manejo, estrutura..." className="w-full px-4 py-3 text-base outline-none" />
            <button type="submit" className="inline-flex items-center gap-2 bg-brand-green px-5 text-sm font-bold uppercase tracking-[0.1em] text-white hover:bg-brand-greenLight">
              <Search size={18} /> <span className="hidden sm:inline">Buscar</span>
            </button>
          </form>
        </div>

        <div className="mt-10">
          {!q ? (
            <p className="text-[#666]">Digite um termo para pesquisar.</p>
          ) : (
            <>
              <p className="mb-8 text-sm text-[#666]">{total} resultado(s) para <strong className="text-[#222]">“{qParam}”</strong>.</p>

              {results.cats.length > 0 && (
                <div className="mb-10">
                  <SectionTitle title="Categorias" />
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {results.cats.map((c) => (
                      <Link key={c.slug} to={`/${c.slug}/`} className="group border border-black/10 p-5 hover:border-brand-green/30">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-green">Categoria</p>
                        <h2 className="mt-2 font-display text-xl font-bold group-hover:text-brand-green">{c.label}</h2>
                        <p className="mt-2 text-sm text-[#555]">{c.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.arts.length > 0 && (
                <div className="mb-10">
                  <SectionTitle title="Publicações" />
                  <div className="space-y-6">
                    {results.arts.map((a) => (
                      <article key={a.id} className="group border-b border-black/10 pb-6 last:border-b-0">
                        <Link to={`/noticias/${a.slug}/`} className="grid gap-4 sm:grid-cols-[180px_1fr]">
                          <img src={a.image} alt={a.imageAlt} className="aspect-[4/3] w-full object-cover bg-[#eee]" loading="lazy" decoding="async" width={576} height={1024} />
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-green">{a.categoryLabel}</p>
                            <h2 className="mt-2 font-display text-2xl font-bold group-hover:text-brand-green">{a.title}</h2>
                            <p className="mt-2 text-sm leading-relaxed text-[#555]">{a.subtitle}</p>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {results.photos.length > 0 && (
                <div className="mb-10">
                  <SectionTitle title="Galeria" />
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {results.photos.map((g) => (
                      <Link key={g.slug} to={`/galeria/${g.slug}/`} className="group">
                        <img src={g.src} alt={g.alt} className="aspect-[4/5] w-full object-cover bg-[#eee]" loading="lazy" decoding="async" width={576} height={1024} />
                        <p className="mt-2 text-sm font-semibold text-[#222] group-hover:text-brand-green">{g.caption}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {total === 0 && (
                <div className="border border-black/10 bg-[#FAFAFA] p-8">
                  <p className="font-display text-2xl font-bold">Nenhum resultado encontrado.</p>
                  <p className="mt-2 text-[#555]">Tente outro termo ou navegue pelas categorias do portal.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
