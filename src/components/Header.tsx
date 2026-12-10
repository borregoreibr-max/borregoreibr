import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Search, Instagram } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SITE, navCategories, media } from '../data/site'

const sideLinks = [
  { label: 'Início', to: '/' },
  { label: 'Borrego Rei', to: '/borrego-rei/' },
  { label: 'Meu rebanho', to: '/rebanho/' },
  { label: 'Nascimentos', to: '/nascimentos/' },
  { label: 'Genética', to: '/genetica/' },
  { label: 'Manejo', to: '/manejo/' },
  { label: 'Ovinocultura', to: '/ovinocultura/' },
  { label: 'Vendas', to: '/vendas/' },
  { label: 'Galeria', to: '/galeria/' },
  { label: 'Sobre nós', to: '/sobre/' },
  { label: 'Contato', to: '/contato/' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const term = q.trim()
    if (!term) return
    navigate(`/pesquisa/?q=${encodeURIComponent(term)}`)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-t-4 border-brand-green bg-white">
      <div className="border-b border-black/10">
        <div className="container-site grid h-[74px] grid-cols-[1fr_auto_1fr] items-center gap-1 sm:h-[100px]">
          <div className="flex items-center">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#252525] hover:text-brand-green"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-lateral"
            >
              <Menu size={22} />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

          <Link to="/" className="flex items-center gap-3 justify-self-center" aria-label="Página inicial Borrego Rei">
            <img src={media('logo-borrego-rei.webp')} alt="Logomarca Borrego Rei" className="h-16 w-16 object-contain sm:h-[88px] sm:w-[88px]" width={88} height={88} />
            <div className="hidden border-l border-black/15 pl-4 leading-none sm:block">
              <span className="block font-display text-2xl font-bold tracking-tight text-brand-green sm:text-3xl">Borrego Rei</span>
              <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.28em] text-[#555] sm:block">Portal de Ovinocultura</span>
            </div>
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-3">
            <Link to="/pesquisa/" aria-label="Buscar no portal" className="grid h-10 w-10 place-items-center text-brand-green md:hidden"><Search size={20}/></Link>
            <form onSubmit={submit} className="hidden items-center border-b border-black/20 md:flex">
              <label htmlFor="busca-topo" className="sr-only">Pesquisar</label>
              <input
                id="busca-topo"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar"
                className="w-28 bg-transparent py-1.5 text-sm text-[#252525] outline-none placeholder:text-[#777] lg:w-40"
              />
              <button type="submit" aria-label="Pesquisar" className="p-1.5 text-[#444] hover:text-brand-green">
                <Search size={18} />
              </button>
            </form>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center text-[#252525] hover:text-brand-green"
              aria-label="Instagram do Borrego Rei"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-black/10 bg-white">
        <nav className="container-site overflow-x-auto" aria-label="Categorias">
          <ul className="flex min-w-max items-center justify-between gap-5 py-3 text-sm font-bold tracking-wide">
            {navCategories.map((c) => (
              <li key={c.to}>
                <NavLink
                  to={c.to}
                  end={c.to === '/'}
                  className={({ isActive }) =>
                    `whitespace-nowrap border-b-2 pb-1 transition-colors ${isActive ? 'border-brand-green text-brand-green' : 'border-transparent text-[#333] hover:text-brand-green'}`
                  }
                >
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60]">
          <button className="absolute inset-0 bg-black/40" aria-label="Fechar menu" onClick={() => setOpen(false)} />
          <aside id="menu-lateral" className="absolute left-0 top-0 flex h-full w-[min(340px,88vw)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
              <span className="font-display text-xl font-bold text-brand-green">Borrego Rei</span>
              <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="p-2 text-[#333] hover:text-brand-green"><X size={22} /></button>
            </div>
            <form onSubmit={submit} className="border-b border-black/10 px-5 py-4">
              <label htmlFor="busca-menu" className="sr-only">Pesquisar no portal</label>
              <div className="flex items-center border border-black/15 px-3">
                <input id="busca-menu" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar no portal" className="w-full bg-transparent py-3 text-sm outline-none" />
                <button type="submit" aria-label="Pesquisar" className="text-[#444] hover:text-brand-green"><Search size={18} /></button>
              </div>
            </form>
            <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Menu lateral">
              <ul className="space-y-1">
                {sideLinks.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block border-b border-black/5 py-3 text-sm font-semibold uppercase tracking-[0.08em] ${isActive ? 'text-brand-green' : 'text-[#252525] hover:text-brand-green'}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-black/10 px-5 py-5">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline">
                <Instagram size={16} /> {SITE.instagramHandle}
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
