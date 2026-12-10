import { media, type Category } from './site'

export const categoryMap: Record<string, Category> = {
  'borrego-rei': { slug: 'borrego-rei', label: 'Borrego Rei', description: 'A história, a essência e o dia a dia do nosso criatório em Teresina.', image: media('sitio-vista-aerea.webp') },
  rebanho: { slug: 'rebanho', label: 'Meu rebanho', description: 'Conheça o rebanho do Borrego Rei, criado com cuidado e dedicação.', image: media('rebanho.webp') },
  nascimentos: { slug: 'nascimentos', label: 'Nascimentos', description: 'Acompanhe os nascimentos e a renovação do nosso rebanho.', image: media('ovino-descansando.webp') },
  genetica: { slug: 'genetica', label: 'Genética', description: 'Seleção, características e evolução do rebanho.', image: media('ovino-destaque.webp') },
  manejo: { slug: 'manejo', label: 'Manejo', description: 'Rotina, alimentação e cuidados com os ovinos.', image: media('alimentacao.webp') },
  ovinocultura: { slug: 'ovinocultura', label: 'Ovinocultura', description: 'Conteúdo sobre o universo da criação de ovinos.', image: media('rebanho.webp') },
  vendas: { slug: 'vendas', label: 'Vendas', description: 'Informações sobre disponibilidade de animais.', image: media('ovino-destaque.webp') },
  galeria: { slug: 'galeria', label: 'Galeria', description: 'Registros em imagem do Borrego Rei.', image: media('sitio-area-verde.webp') },
}

export const allCategories = Object.values(categoryMap)

export const getCategory = (slug: string) => categoryMap[slug]
