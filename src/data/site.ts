export const SITE = {
  name: 'Borrego Rei',
  fullName: 'BorregoReiBR',
  tagline: 'Portal de ovinocultura e criação',
  description:
    'Notícias, informações e divulgação do criatório Borrego Rei. Ovinocultura em Teresina, Piauí.',
  location: 'Teresina — Piauí, Brasil',
  instagram: 'https://www.instagram.com/borregorei/',
  instagramHandle: '@borregorei',
  base: import.meta.env.BASE_URL,
  origin: 'https://borregoreibr-max.github.io',
  url: 'https://borregoreibr-max.github.io/borregoreibr',
  language: 'pt-BR',
  locale: 'pt_BR',
}

export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`

export const thumbUrl = (url: string) => url.replace(/\.webp$/, '-320.webp')

export type Category = {
  slug: string
  label: string
  description: string
  image: string
}

export const categories: Category[] = [
  { slug: 'borrego-rei', label: 'Borrego Rei', description: 'A história, a essência e o dia a dia do nosso criatório em Teresina.', image: media('sitio-vista-aerea.webp') },
  { slug: 'rebanho', label: 'Meu rebanho', description: 'Conheça o rebanho do Borrego Rei, criado com cuidado e dedicação.', image: media('rebanho.webp') },
  { slug: 'nascimentos', label: 'Nascimentos', description: 'Acompanhe os nascimentos e a renovação do nosso rebanho.', image: media('ovino-descansando.webp') },
  { slug: 'genetica', label: 'Genética', description: 'Seleção, características e evolução do rebanho.', image: media('ovino-destaque.webp') },
  { slug: 'manejo', label: 'Manejo', description: 'Rotina, alimentação e cuidados com os ovinos.', image: media('alimentacao.webp') },
  { slug: 'ovinocultura', label: 'Ovinocultura', description: 'Conteúdo sobre o universo da criação de ovinos.', image: media('rebanho.webp') },
  { slug: 'vendas', label: 'Vendas', description: 'Informações sobre disponibilidade de animais.', image: media('ovino-destaque.webp') },
  { slug: 'galeria', label: 'Galeria', description: 'Registros em imagem do Borrego Rei.', image: media('sitio-area-verde.webp') },
]

export const navCategories = [
  { label: 'Início', to: '/' },
  { label: 'Borrego Rei', to: '/borrego-rei/' },
  { label: 'Meu rebanho', to: '/rebanho/' },
  { label: 'Nascimentos', to: '/nascimentos/' },
  { label: 'Genética', to: '/genetica/' },
  { label: 'Manejo', to: '/manejo/' },
  { label: 'Ovinocultura', to: '/ovinocultura/' },
  { label: 'Vendas', to: '/vendas/' },
  { label: 'Galeria', to: '/galeria/' },
]
