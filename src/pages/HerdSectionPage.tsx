import { Link, useParams } from 'react-router-dom'
import { Breadcrumb } from '../components/ArticleCard'
import { media } from '../data/site'
import { animals, getAnimal } from '../data/animals'

const meta: Record<string, { title: string; desc: string; image: string }> = {
  reprodutores: { title: 'Reprodutores', desc: 'Área reservada para apresentação dos reprodutores do Borrego Rei. As informações serão publicadas pelo proprietário.', image: media('ovino-destaque.webp') },
  matrizes: { title: 'Matrizes', desc: 'Área reservada para apresentação das matrizes do rebanho. As informações serão publicadas pelo proprietário.', image: media('rebanho.webp') },
  borregos: { title: 'Borregos', desc: 'Acompanhamento dos borregos e jovens do rebanho. As informações serão publicadas pelo proprietário.', image: media('ovino-descansando.webp') },
}

export default function HerdSectionPage() {
  const { seg = '', slug } = useParams()
  const section = meta[seg]

  // Individual animal page (prepared for future data)
  if (slug) {
    const animal = getAnimal(slug)
    if (!animal) {
      return (
        <div className="container-site py-16">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu rebanho', to: '/rebanho/' }, { label: section?.title || seg, to: `/rebanho/${seg}/` }, { label: 'Perfil não encontrado' }]} />
          <h1 className="mt-6 font-display text-4xl font-bold">Perfil não encontrado</h1>
          <p className="mt-4 text-[#555]">Este perfil de animal ainda não foi publicado.</p>
          <Link to={`/rebanho/${seg}/`} className="mt-6 inline-block font-semibold text-brand-green hover:underline">Voltar</Link>
        </div>
      )
    }
    return (
      <div className="container-site py-8">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu rebanho', to: '/rebanho/' }, { label: section?.title || seg, to: `/rebanho/${seg}/` }, { label: animal.name }]} />
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <img src={animal.image} alt={animal.name} className="w-full bg-[#eee] object-cover aspect-[4/5]" />
          <div>
            <p className="section-kicker mb-4">{section?.title || 'Rebanho'}</p>
            <h1 className="font-display text-4xl font-bold">{animal.name}</h1>
            <dl className="mt-6 space-y-3 text-sm">
              {animal.identification && <div><dt className="font-semibold text-[#222]">Identificação</dt><dd className="text-[#555]">{animal.identification}</dd></div>}
              {animal.breed && <div><dt className="font-semibold text-[#222]">Raça</dt><dd className="text-[#555]">{animal.breed}</dd></div>}
              {animal.sex && <div><dt className="font-semibold text-[#222]">Sexo</dt><dd className="text-[#555]">{animal.sex}</dd></div>}
              {animal.birthDate && <div><dt className="font-semibold text-[#222]">Nascimento</dt><dd className="text-[#555]">{animal.birthDate}</dd></div>}
              {animal.available !== undefined && <div><dt className="font-semibold text-[#222]">Disponibilidade</dt><dd className="text-[#555]">{animal.available ? 'Disponível' : 'Consulte'}</dd></div>}
            </dl>
          </div>
        </div>
      </div>
    )
  }

  if (!section) {
    return (
      <div className="container-site py-16">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu rebanho', to: '/rebanho/' }, { label: 'Não encontrado' }]} />
        <h1 className="mt-6 font-display text-4xl font-bold">Página não encontrada</h1>
        <Link to="/rebanho/" className="mt-6 inline-block font-semibold text-brand-green hover:underline">Voltar ao rebanho</Link>
      </div>
    )
  }

  const list = animals.filter((a) => a.published && a.category === seg)

  return (
    <div className="bg-white">
      <section className="border-b border-black/10">
        <div className="container-site py-6">
          <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Meu rebanho', to: '/rebanho/' }, { label: section.title }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="section-kicker mb-4">Meu rebanho</p>
              <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">{section.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#444]">{section.desc}</p>
            </div>
            <img src={section.image} alt={section.title} className="aspect-[16/10] w-full bg-[#eee] object-cover" loading="eager" decoding="async" width={576} height={1024} />
          </div>
        </div>
      </section>
      <section className="container-site py-10">
        {list.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <Link key={a.id} to={`/rebanho/${seg}/${a.slug}/`} className="group">
                <img src={a.image} alt={a.name} className="aspect-[4/5] w-full object-cover bg-[#eee]" loading="lazy" />
                <h2 className="mt-3 font-display text-xl font-bold group-hover:text-brand-green">{a.name}</h2>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-black/10 bg-[#FAFAFA] p-8">
            <p className="font-display text-2xl font-bold text-[#101010]">Perfis em breve.</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-[#555]">
              Os perfis individuais de {section.title.toLowerCase()} serão publicados aqui pelo proprietário do Borrego Rei, com informações e fotos confirmadas.
            </p>
            <Link to="/contato/" className="mt-5 inline-block font-semibold text-brand-green hover:underline">Fale com o Borrego Rei</Link>
          </div>
        )}
      </section>
    </div>
  )
}
