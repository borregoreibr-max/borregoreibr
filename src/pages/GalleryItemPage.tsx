import { Link, Navigate, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Breadcrumb } from '../components/ArticleCard'
import { galleryItems, getGalleryItem } from '../data/gallery'
import { thumbUrl } from '../data/site'

export default function GalleryItemPage() {
  const { slug = '' } = useParams()
  const item = getGalleryItem(slug)
  const index = galleryItems.findIndex((g) => g.slug === slug)
  if (slug === 'manejo-do-rebanho' || slug === 'ovino-no-gramado') return <Navigate to="/galeria/" replace />

  if (!item) {
    return (
      <div className="container-site py-16">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Galeria', to: '/galeria/' }, { label: 'Imagem não encontrada' }]} />
        <h1 className="mt-6 font-display text-4xl font-bold">Imagem não encontrada</h1>
        <Link to="/galeria/" className="mt-6 inline-block font-semibold text-brand-green hover:underline">Voltar para a galeria</Link>
      </div>
    )
  }

  const prev = galleryItems[(index - 1 + galleryItems.length) % galleryItems.length]
  const next = galleryItems[(index + 1) % galleryItems.length]

  return (
    <div className="bg-white">
      <div className="container-site py-6">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Galeria', to: '/galeria/' }, { label: item.caption }]} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <figure>
            <div className="bg-[#F5F5F5] p-2 sm:p-4">
              <img src={item.src} alt={item.alt} className="mx-auto max-h-[78vh] w-auto max-w-full object-contain" loading="eager" decoding="async" width={576} height={1024} />
            </div>
            <figcaption className="mt-4 flex items-start justify-between gap-4 border-b border-black/10 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-green">{item.category}</p>
                <h1 className="mt-2 font-display text-3xl font-bold text-[#101010]">{item.caption}</h1>
                <p className="mt-2 text-sm text-[#666]">{item.alt}</p>
              </div>
              <p className="shrink-0 text-sm text-[#707070]">{index + 1} / {galleryItems.length}</p>
            </figcaption>
            <div className="mt-4 flex items-center justify-between gap-4">
              <Link to={`/galeria/${prev.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#333] hover:text-brand-green">
                <ChevronLeft size={18} /> Anterior
              </Link>
              <Link to={`/galeria/${next.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#333] hover:text-brand-green">
                Próxima <ChevronRight size={18} />
              </Link>
            </div>
          </figure>
          <aside className="lg:border-l lg:border-black/10 lg:pl-8">
            <p className="section-kicker mb-4">Mais imagens</p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {galleryItems.filter((g) => g.slug !== item.slug).slice(0, 4).map((g) => (
                <Link key={g.slug} to={`/galeria/${g.slug}/`} className="group flex items-center gap-3">
                  <img src={thumbUrl(g.src)} alt={g.alt} className="h-20 w-20 object-cover bg-[#eee]" loading="lazy" decoding="async" width={320} height={320} />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-green">{g.category}</p>
                    <p className="mt-1 text-sm font-semibold text-[#222] group-hover:text-brand-green">{g.caption}</p>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
