import { Breadcrumb, SectionTitle } from '../components/ArticleCard'
import { media, SITE } from '../data/site'

export default function StructurePage() {
  const blocks = [
    { img: media('sitio-area-verde.webp'), title: 'Área verde', text: 'Espaço aberto e ambiente natural para o bem-estar do rebanho.' },
    { img: media('instalacoes.webp'), title: 'Instalações', text: 'Ambientes funcionais que apoiam a rotina do criatório.' },
    { img: media('ovinos-no-aprisco.webp'), title: 'Aprisco', text: 'Espaço de recolhimento e acompanhamento dos ovinos.' },
    { img: media('alimentacao.webp'), title: 'Alimentação', text: 'Rotina alimentar acompanhada com atenção e responsabilidade.' },
  ]
  return (
    <div className="bg-white">
      <section className="border-b border-black/10">
        <div className="container-site py-6">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Nossa estrutura' }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="section-kicker mb-4">Borrego Rei</p>
              <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Nossa estrutura</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#444]">
                A estrutura do Borrego Rei foi pensada para oferecer um ambiente adequado à criação, unindo espaço, funcionalidade e cuidado em cada etapa da rotina.
              </p>
            </div>
            <img src={media('sitio-vista-aerea-2.webp')} alt="Vista aérea da propriedade Borrego Rei" className="aspect-[16/10] w-full bg-[#eee] object-cover" loading="eager" decoding="async" width={576} height={1024} />
          </div>
        </div>
      </section>
      <section className="container-site py-10">
        <SectionTitle title="Espaços do criatório" />
        <div className="grid gap-8 sm:grid-cols-2">
          {blocks.map((b) => (
            <article key={b.title}>
              <img src={b.img} alt={b.title} className="aspect-[4/3] w-full bg-[#eee] object-cover" loading="lazy" decoding="async" width={576} height={1024} />
              <h2 className="mt-4 font-display text-2xl font-bold text-[#101010]">{b.title}</h2>
              <p className="mt-2 leading-relaxed text-[#555]">{b.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 border border-black/10 bg-[#FAFAFA] p-8">
          <p className="font-display text-2xl font-bold">Quer conhecer mais do Borrego Rei?</p>
          <p className="mt-2 text-[#555]">Acompanhe a rotina e os registros do criatório pelo Instagram.</p>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex bg-brand-green px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-greenLight">Ver Instagram</a>
        </div>
      </section>
    </div>
  )
}
