import { Breadcrumb } from '../components/ArticleCard'
import { media, SITE } from '../data/site'

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="container-site py-6">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Sobre nós' }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="section-kicker mb-4">Sobre o Borrego Rei</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Tradição, cuidado e respeito pelo campo.</h1>
            <div className="mt-8 space-y-5 text-[18px] leading-[1.85] text-[#2A2A2A]">
              <p>O <strong>Borrego Rei</strong> nasce da paixão pela criação de ovinos e pela vida no campo. Em Teresina, no Piauí, cultivamos uma criação feita com dedicação, atenção diária e orgulho pelo que fazemos.</p>
              <p>Cada detalhe importa: do cuidado com o rebanho ao manejo responsável, da alimentação à preservação do bem-estar animal. Nosso compromisso é conduzir a criação com seriedade, respeito e amor pela terra.</p>
              <p>Mais do que um criatório, o Borrego Rei é a expressão de uma essência — a grandeza do campo refletida em cada animal, em cada espaço e em cada escolha.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-black/10 pt-8">
              <div>
                <p className="font-display text-3xl font-bold text-brand-green">Teresina</p>
                <p className="mt-1 text-sm uppercase tracking-[0.14em] text-[#666]">Piauí, Brasil</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-brand-green">Ovinocultura</p>
                <p className="mt-1 text-sm uppercase tracking-[0.14em] text-[#666]">Criação com dedicação</p>
              </div>
            </div>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex bg-brand-green px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-greenLight">
              Acompanhar no Instagram
            </a>
          </div>
          <figure>
            <img src={media('rebanho.webp')} alt="Rebanho do Borrego Rei em área externa" className="w-full bg-[#eee] object-cover aspect-[4/5]" loading="eager" decoding="async" width={576} height={1024} />
            <figcaption className="mt-2 text-sm text-[#666]">Rebanho do Borrego Rei em Teresina.</figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}
