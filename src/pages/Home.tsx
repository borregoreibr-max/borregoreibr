import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera } from 'lucide-react'
import { articles, type Article } from '../data/articles'
import { galleryItems } from '../data/gallery'
import { navCategories, thumbUrl } from '../data/site'
import { ArticleRow, SectionTitle } from '../components/ArticleCard'

function Story({ article, lead = false, photo = false }: { article: Article; lead?: boolean; photo?: boolean }) {
  const Heading = lead ? 'h1' : 'h2'
  return <article className={lead ? 'lead-story' : 'brief-story'}>
    <Link className="story-link group" to={`/noticias/${article.slug}/`}>
      {photo && <div className="story-frame"><img src={article.image} alt={article.imageAlt} width="576" height="1024" fetchPriority={lead ? 'high' : 'auto'} /></div>}
      <p className="folio-label">{article.categoryLabel}</p>
      <Heading>{article.title}</Heading>
      {(lead || !photo) && <p className="story-summary">{article.subtitle}</p>}
    </Link>
  </article>
}

export default function Home() {
  const published = articles.filter(a => a.published)
  const lead = published.find(a => a.highlight) ?? published[0]
  const aprisco = published.find(a => a.slug === 'ovinos-no-aprisco-cuidado-e-acompanhamento' && a !== lead)
  const alimentacao = published.find(a => a.slug === 'alimentacao-com-cuidado-e-qualidade' && a !== lead)
  const latest = published.filter(a => ![lead, aprisco, alimentacao].includes(a))
  const album = galleryItems.filter(p => ['ovino-em-destaque', 'momento-de-repouso', 'rebanho-em-area-externa'].includes(p.slug)).reverse()

  return <div className="container-site editorial-home">
    <div className="edition-line"><span>Caderno de campo</span><span>Teresina · Piauí</span></div>
    <section aria-label="Destaques da capa" className="front-grid">
      <div>{lead && <Story article={lead} lead photo />}</div>
      <div className="front-middle">
        {aprisco && <Story article={aprisco} photo />}
        {alimentacao && <Story article={alimentacao} />}
      </div>
      <aside className="photo-column">
        <p className="folio-label flex items-center gap-2"><Camera size={17} /> Ensaio fotográfico</p>
        <h2><Link to="/galeria/">Retratos do rebanho</Link></h2>
        <ol>{album.map((p,i) => <li key={p.slug}>
          <Link to={`/galeria/${p.slug}/`} className="portrait-link"><img src={thumbUrl(p.src)} alt={p.alt} width="88" height="88"/><span><small>Registro 0{i+1}</small>{p.caption}</span></Link>
        </li>)}</ol>
        <Link className="more-link" to="/galeria/">Abrir a galeria <ArrowUpRight size={16}/></Link>
      </aside>
    </section>
    <div className="lower-grid">
      <section><SectionTitle kicker="Arquivo editorial" title="Mais do criatório" to="/noticias/" />{latest.map(a => <ArticleRow key={a.id} article={a}/>)}</section>
      <aside><SectionTitle kicker="Guia do leitor" title="Explore o portal"/>
        <div className="guide-links">{[...navCategories.slice(1), { label:'Estrutura',to:'/estrutura/' }, { label:'Contato',to:'/contato/' }].map(c => <Link to={c.to} key={c.to}>{c.label}<ArrowUpRight size={16}/></Link>)}</div>
      </aside>
    </div>
  </div>
}
