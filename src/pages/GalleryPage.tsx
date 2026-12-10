import { Link } from 'react-router-dom'
import { Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { galleryItems } from '../data/gallery'

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-black/10">
        <div className="container-site py-6">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Galeria' }]} />
          <div className="mt-6 max-w-3xl">
            <p className="section-kicker mb-4">Borrego Rei em imagens</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Galeria</h1>
            <p className="mt-5 text-lg leading-relaxed text-[#444]">
              Registros reais do sítio, do rebanho e da rotina da criação no Borrego Rei. Clique em uma imagem para abrir.
            </p>
          </div>
        </div>
      </section>
      <section className="container-site py-10">
        <SectionTitle title="Todos os registros" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {galleryItems.map((img, i) => (
            <Link
              key={img.slug}
              to={`/galeria/${img.slug}/`}
              className={`group relative overflow-hidden bg-[#eee] ${i === 0 ? 'col-span-2 row-span-2 min-h-[320px]' : 'min-h-[180px] md:min-h-[240px]'}`}
              aria-label={`Abrir imagem: ${img.caption}`}
            >
              <img src={img.src} alt={img.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" decoding="async" width={576} height={1024} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">{img.category}</p>
                <p className="mt-1 text-sm font-semibold text-white">{img.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
