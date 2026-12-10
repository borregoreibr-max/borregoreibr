import { Link } from 'react-router-dom'
import { Instagram, ArrowUp } from 'lucide-react'
import { SITE, media, navCategories } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand-green bg-[#111] text-white">
      <div className="container-site grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={media('logo-borrego-rei-176.webp')} alt="Logomarca Borrego Rei" className="h-12 w-12 rounded-full object-cover ring-1 ring-white/20" width={48} height={48} loading="lazy" />
            <div>
              <p className="font-display text-2xl font-bold text-white">Borrego Rei</p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C0C0C0]">Portal de Ovinocultura</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#CFCFCF]">
            Notícias, informações e divulgação do criatório Borrego Rei. Criação de ovinos em Teresina, Piauí.
          </p>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-green">
            <Instagram size={16} /> {SITE.instagramHandle}
          </a>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C0C0C0]">Categorias</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navCategories.map((c) => (
              <li key={c.to}><Link to={c.to} className="text-[#E5E5E5] hover:text-white hover:underline">{c.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C0C0C0]">Institucional</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/sobre/" className="text-[#E5E5E5] hover:text-white hover:underline">Sobre nós</Link></li>
            <li><Link to="/contato/" className="text-[#E5E5E5] hover:text-white hover:underline">Contato</Link></li>
            <li><Link to="/pesquisa/" className="text-[#E5E5E5] hover:text-white hover:underline">Pesquisa</Link></li>
            <li><Link to="/noticias/" className="text-[#E5E5E5] hover:text-white hover:underline">Todas as publicações</Link></li>
          </ul>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-6 inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5E5E5] hover:border-white/50"
          >
            <ArrowUp size={14} /> Voltar ao topo
          </button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-[#9A9A9A] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.</p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  )
}
