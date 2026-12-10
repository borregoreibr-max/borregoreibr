import { Link } from 'react-router-dom'
import { Breadcrumb } from '../components/ArticleCard'

export default function NotFoundPage() {
  return (
    <div className="container-site py-16">
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Página não encontrada' }]} />
      <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-green">Erro 404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Página não encontrada</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#555]">O conteúdo que você procurou não existe ou foi movido.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="bg-brand-green px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-greenLight">Ir para o início</Link>
        <Link to="/noticias/" className="border border-black/20 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#222] hover:border-brand-green hover:text-brand-green">Ver publicações</Link>
      </div>
    </div>
  )
}
