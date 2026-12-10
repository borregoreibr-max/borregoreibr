import { media } from './site'

export type GalleryItem = {
  slug: string
  src: string
  alt: string
  caption: string
  category: string
}

export const galleryItems: GalleryItem[] = [
  { slug: 'vista-aerea-do-sitio', src: media('sitio-vista-aerea.webp'), alt: 'Vista aérea do sítio Borrego Rei em Teresina', caption: 'Vista aérea do sítio', category: 'Propriedade' },
  { slug: 'area-verde', src: media('sitio-area-verde.webp'), alt: 'Área verde do sítio Borrego Rei', caption: 'Área verde', category: 'Propriedade' },
  { slug: 'instalacoes-do-criatorio', src: media('instalacoes.webp'), alt: 'Instalações do criatório Borrego Rei', caption: 'Instalações do criatório', category: 'Estrutura' },
  { slug: 'ovinos-no-aprisco', src: media('ovinos-no-aprisco.webp'), alt: 'Ovinos no aprisco do Borrego Rei', caption: 'Ovinos no aprisco', category: 'Rebanho' },
  { slug: 'rebanho-em-area-externa', src: media('rebanho.webp'), alt: 'Rebanho Borrego Rei em área externa', caption: 'Rebanho em área externa', category: 'Rebanho' },
  { slug: 'ovino-em-destaque', src: media('ovino-destaque.webp'), alt: 'Ovino em destaque no Borrego Rei', caption: 'Ovino em destaque', category: 'Rebanho' },
  { slug: 'momento-de-repouso', src: media('ovino-descansando.webp'), alt: 'Ovino em repouso no Borrego Rei', caption: 'Momento de repouso', category: 'Rebanho' },
  { slug: 'alimentacao-do-rebanho', src: media('alimentacao.webp'), alt: 'Alimentação do rebanho no Borrego Rei', caption: 'Alimentação do rebanho', category: 'Manejo' },
  { slug: 'vista-aerea-ampla', src: media('sitio-vista-aerea-2.webp'), alt: 'Vista aérea ampla do sítio Borrego Rei', caption: 'O sítio em perspectiva', category: 'Propriedade' },
]

export const getGalleryItem = (slug: string) => galleryItems.find((g) => g.slug === slug)
