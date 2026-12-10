import { Instagram, MapPin } from 'lucide-react'
import { Breadcrumb } from '../components/ArticleCard'
import { SITE, media } from '../data/site'

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="container-site py-6">
        <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Contato' }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="section-kicker mb-4">Contato</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Vamos conversar.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#444]">
              Quer saber mais sobre o Borrego Rei? Entre em contato pelo nosso Instagram. Estamos à disposição para apresentar nossa criação.
            </p>
            <div className="mt-10 space-y-4">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 border border-black/10 p-5 hover:border-brand-green/30">
                <div className="flex h-11 w-11 items-center justify-center border border-brand-green/30 text-brand-green"><Instagram size={20} /></div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#101010]">Instagram</p>
                  <p className="mt-1 text-[#555]">{SITE.instagramHandle}</p>
                </div>
              </a>
              <div className="flex items-start gap-4 border border-black/10 p-5">
                <div className="flex h-11 w-11 items-center justify-center border border-brand-green/30 text-brand-green"><MapPin size={20} /></div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#101010]">Localização</p>
                  <p className="mt-1 text-[#555]">{SITE.location}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border border-black/10 bg-[#FAFAFA] p-8 lg:p-10">
            <p className="font-display text-3xl font-bold leading-tight text-[#101010]">A grandeza do campo começa com uma boa conversa.</p>
            <p className="mt-5 leading-relaxed text-[#555]">Acompanhe nosso trabalho, veja o dia a dia da criação e fale diretamente conosco pelo Instagram.</p>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 bg-brand-green px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-white hover:bg-brand-greenLight">
              <Instagram size={18} /> Enviar mensagem no Instagram
            </a>
            <img src={media('sitio-vista-aerea-2.webp')} alt="Sítio Borrego Rei" className="mt-8 aspect-[16/9] w-full object-cover" loading="lazy" decoding="async" width={576} height={1024} />
          </div>
        </div>
      </div>
    </div>
  )
}
