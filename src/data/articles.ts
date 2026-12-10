import { media } from './site'

export type Article = {
  id: string
  slug: string
  title: string
  subtitle: string
  category: string
  categoryLabel: string
  image: string
  imageAlt: string
  imageCaption?: string
  content: string[]
  highlight?: boolean
  featured?: boolean
  published: boolean
  date?: string
  author?: string
}

export const articles: Article[] = [
  {
    id: 'a1',
    slug: 'conheca-de-perto-o-universo-do-borrego-rei',
    title: 'Conheça de perto o universo do Borrego Rei',
    subtitle: 'Criação de ovinos em Teresina, no Piauí, feita com dedicação, cuidado diário e respeito ao campo.',
    category: 'borrego-rei',
    categoryLabel: 'Borrego Rei',
    image: media('sitio-vista-aerea.webp'),
    imageAlt: 'Vista aérea do sítio Borrego Rei em Teresina, Piauí',
    imageCaption: 'Vista aérea do sítio Borrego Rei, em Teresina (PI).',
    content: [
      'O Borrego Rei é um criatório de ovinos localizado em Teresina, no Piauí. Nascido da paixão pela criação e pela vida no campo, o projeto representa a união entre cuidado, dedicação e orgulho pela ovinocultura.',
      'Cada detalhe da rotina recebe atenção: do acompanhamento do rebanho ao manejo responsável, da alimentação ao bem-estar dos animais. O resultado é uma criação conduzida com seriedade e respeito.',
      'Mais do que um criatório, o Borrego Rei é a expressão de uma essência — a grandeza do campo refletida em cada animal, em cada espaço e em cada escolha feita no dia a dia.',
      'Acompanhe por aqui as novidades, conheça nosso rebanho, nossa estrutura e o universo da criação de ovinos no Borrego Rei.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'a2',
    slug: 'conheca-nosso-rebanho',
    title: 'Conheça nosso rebanho',
    subtitle: 'Os ovinos do Borrego Rei são acompanhados de perto, com atenção ao bem-estar e ao desenvolvimento de cada animal.',
    category: 'rebanho',
    categoryLabel: 'Meu rebanho',
    image: media('rebanho.webp'),
    imageAlt: 'Rebanho Borrego Rei em área externa',
    imageCaption: 'Rebanho do Borrego Rei em área externa.',
    highlight: true,
    content: [
      'O rebanho é o coração do Borrego Rei. Cada animal faz parte de uma criação conduzida com cuidado diário, observação constante e respeito ao ritmo do campo.',
      'Acompanhamos o desenvolvimento dos ovinos com atenção, buscando sempre oferecer condições adequadas para saúde, conforto e bem-estar.',
      'Conhecer o rebanho é conhecer de perto o trabalho que move o Borrego Rei: uma criação feita com responsabilidade e paixão pela ovinocultura.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'a3',
    slug: 'por-dentro-da-nossa-estrutura',
    title: 'Por dentro da nossa estrutura',
    subtitle: 'Espaço, funcionalidade e cuidado em cada ambiente do criatório.',
    category: 'borrego-rei',
    categoryLabel: 'Borrego Rei',
    image: media('instalacoes.webp'),
    imageAlt: 'Instalações do criatório Borrego Rei',
    imageCaption: 'Instalações do criatório Borrego Rei.',
    content: [
      'A estrutura do Borrego Rei foi pensada para apoiar a rotina da criação e oferecer um ambiente adequado para os animais.',
      'Da área verde aos espaços de manejo, cada parte do criatório cumpre um papel importante no cuidado com o rebanho.',
      'Um ambiente bem cuidado contribui para o bem-estar dos ovinos e para a organização do trabalho no campo.',
    ],
    featured: true,
    published: true,
  },
  {
    id: 'a4',
    slug: 'a-rotina-dos-ovinos-no-borrego-rei',
    title: 'A rotina dos ovinos no Borrego Rei',
    subtitle: 'Manejo, alimentação e acompanhamento fazem parte do dia a dia da criação.',
    category: 'manejo',
    categoryLabel: 'Manejo',
    image: media('ovinos-no-aprisco.webp'),
    imageAlt: 'Ovinos no aprisco do Borrego Rei',
    imageCaption: 'Ovinos no aprisco do Borrego Rei.',
    content: [
      'A rotina no criatório exige atenção constante. O manejo dos ovinos é realizado com cuidado, buscando garantir tranquilidade e segurança para os animais.',
      'Acompanhamento diário, observação do comportamento e cuidados regulares são parte essencial do trabalho no Borrego Rei.',
      'Uma rotina bem conduzida reflete diretamente na saúde e no bem-estar do rebanho.',
    ],
    published: true,
  },
  {
    id: 'a5',
    slug: 'alimentacao-com-cuidado-e-qualidade',
    title: 'Alimentação com cuidado e qualidade',
    subtitle: 'A nutrição é parte fundamental da rotina e do desenvolvimento do rebanho.',
    category: 'manejo',
    categoryLabel: 'Manejo',
    image: media('alimentacao.webp'),
    imageAlt: 'Alimentação do rebanho no Borrego Rei',
    imageCaption: 'Alimentação do rebanho no criatório.',
    content: [
      'A alimentação dos ovinos é acompanhada com atenção no dia a dia do Borrego Rei. Uma nutrição adequada contribui para o desenvolvimento e o bem-estar do rebanho.',
      'Cuidar da alimentação é cuidar da base da criação. Por isso, a rotina alimentar recebe acompanhamento e responsabilidade.',
    ],
    published: true,
  },
  {
    id: 'a6',
    slug: 'conheca-nossa-propriedade',
    title: 'Conheça nossa propriedade',
    subtitle: 'Área verde, espaço aberto e a paisagem do campo em Teresina.',
    category: 'borrego-rei',
    categoryLabel: 'Borrego Rei',
    image: media('sitio-area-verde.webp'),
    imageAlt: 'Área verde do sítio Borrego Rei',
    imageCaption: 'Área verde do sítio Borrego Rei.',
    content: [
      'A propriedade do Borrego Rei reúne espaço, natureza e a tranquilidade do campo. É nesse ambiente que o rebanho é criado e acompanhado diariamente.',
      'A área verde oferece um cenário que combina com a essência da criação: espaço aberto, contato com a terra e respeito ao ritmo natural dos animais.',
    ],
    published: true,
  },
  {
    id: 'a7',
    slug: 'o-borrego-rei-em-imagens',
    title: 'O Borrego Rei em imagens',
    subtitle: 'Registros reais do sítio, do rebanho e da rotina da criação.',
    category: 'galeria',
    categoryLabel: 'Galeria',
    image: media('ovino-destaque.webp'),
    imageAlt: 'Ovino em destaque no Borrego Rei',
    imageCaption: 'Registro do rebanho no Borrego Rei.',
    content: [
      'As imagens do Borrego Rei mostram um pouco do que acontece no dia a dia do criatório: o rebanho, a estrutura, o campo e os momentos que representam a nossa criação.',
      'Cada registro revela a dedicação e o cuidado que fazem parte da rotina do Borrego Rei em Teresina, Piauí.',
      'Visite a galeria completa para ver mais registros do nosso criatório.',
    ],
    published: true,
  },
  {
    id: 'a8',
    slug: 'ovinos-no-aprisco-cuidado-e-acompanhamento',
    title: 'Ovinos no aprisco: cuidado e acompanhamento',
    subtitle: 'O aprisco é parte importante da rotina de proteção e manejo do rebanho.',
    category: 'manejo',
    categoryLabel: 'Manejo',
    image: media('ovinos-no-aprisco.webp'),
    imageAlt: 'Ovinos no aprisco do Borrego Rei',
    imageCaption: 'Ovinos no aprisco do Borrego Rei.',
    content: [
      'O aprisco cumpre um papel essencial na rotina do criatório, oferecendo um espaço adequado para momentos de recolhimento e acompanhamento dos ovinos.',
      'Cuidar da estrutura e do conforto dos animais é parte do compromisso do Borrego Rei com uma criação responsável.',
    ],
    published: true,
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug && a.published)
export const getByCategory = (cat: string) => articles.filter((a) => a.category === cat && a.published)
export const getFeatured = () => articles.filter((a) => a.featured && a.published)
export const getLatest = () => articles.filter((a) => a.published).slice(0, 6)
export const getRelated = (slug: string, cat: string) =>
  articles.filter((a) => a.slug !== slug && a.published && a.category === cat).slice(0, 3)
    .concat(articles.filter((a) => a.slug !== slug && a.published && a.category !== cat))
    .filter((a, i, arr) => arr.findIndex((x) => x.id === a.id) === i)
    .slice(0, 4)
