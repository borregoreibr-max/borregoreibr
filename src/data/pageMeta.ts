import { media } from './site'

export type CategoryFallback = {
  title: string
  description: string
  image: string
  kicker: string
}

export const categoryFallback: Record<string, CategoryFallback> = {
  nascimentos: { title: 'Nascimentos', description: 'Acompanhe os nascimentos e a renovação do nosso rebanho. Em breve novas publicações desta categoria.', image: media('ovino-descansando.webp'), kicker: 'Borrego Rei' },
  genetica: { title: 'Genética', description: 'Seleção, características e evolução do rebanho. Em breve novas publicações desta categoria.', image: media('ovino-destaque.webp'), kicker: 'Borrego Rei' },
  ovinocultura: { title: 'Ovinocultura', description: 'Conteúdo sobre o universo da criação de ovinos. Em breve novas publicações desta categoria.', image: media('rebanho.webp'), kicker: 'Universo ovino' },
  vendas: { title: 'Animais disponíveis', description: 'Para informações sobre disponibilidade de animais, entre em contato pelo Instagram do Borrego Rei. Quando houver animais divulgados, eles aparecerão aqui.', image: media('ovino-destaque.webp'), kicker: 'Borrego Rei' },
  'borrego-rei': { title: 'Borrego Rei', description: 'A história, a essência e o dia a dia do nosso criatório em Teresina, Piauí.', image: media('sitio-vista-aerea.webp'), kicker: 'O criatório' },
  manejo: { title: 'Manejo', description: 'Rotina, alimentação e cuidados com os ovinos no Borrego Rei.', image: media('alimentacao.webp'), kicker: 'Rotina' },
}

export type HerdSection = {
  title: string
  desc: string
  image: string
}

export const herdSections: Record<string, HerdSection> = {
  reprodutores: { title: 'Reprodutores', desc: 'Área reservada para apresentação dos reprodutores do Borrego Rei. As informações serão publicadas pelo proprietário.', image: media('ovino-destaque.webp') },
  matrizes: { title: 'Matrizes', desc: 'Área reservada para apresentação das matrizes do rebanho. As informações serão publicadas pelo proprietário.', image: media('rebanho.webp') },
  borregos: { title: 'Borregos', desc: 'Acompanhamento dos borregos e jovens do rebanho. As informações serão publicadas pelo proprietário.', image: media('ovino-descansando.webp') },
}

export type PortalPage = {
  slug: string
  label: string
  description: string
}

export const portalPages: PortalPage[] = [
  { slug: 'sobre', label: 'Sobre nós', description: 'Conheça a história, a essência e o compromisso do criatório Borrego Rei com a ovinocultura em Teresina, Piauí.' },
  { slug: 'contato', label: 'Contato', description: 'Fale com o Borrego Rei pelo Instagram. Estamos à disposição para apresentar nossa criação em Teresina, Piauí.' },
  { slug: 'estrutura', label: 'Estrutura', description: 'Espaço, funcionalidade e cuidado em cada ambiente do criatório: área verde, instalações, aprisco e alimentação.' },
  { slug: 'noticias', label: 'Últimas publicações', description: 'Acompanhe as publicações do Borrego Rei sobre o criatório, o rebanho e o universo da ovinocultura.' },
  { slug: 'pesquisa', label: 'Pesquisa', description: 'Busque publicações, categorias, registros e perfis do portal Borrego Rei.' },
]
