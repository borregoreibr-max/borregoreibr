export type Animal = {
  id: string
  slug: string
  name: string
  identification?: string
  image: string
  gallery?: string[]
  breed?: string
  sex?: 'Macho' | 'Fêmea'
  birthDate?: string
  age?: string
  weight?: string
  father?: string
  mother?: string
  lineage?: string
  characteristics?: string[]
  history?: string
  available?: boolean
  category: 'reprodutores' | 'matrizes' | 'borregos'
  published: boolean
}

// Estrutura preparada para cadastro futuro pelo proprietário.
// Nenhum animal fictício cadastrado nesta etapa.
export const animals: Animal[] = []

export const getAnimal = (slug: string) => animals.find((a) => a.slug === slug && a.published)
export const getAnimalsByCategory = (cat: Animal['category']) => animals.filter((a) => a.category === cat && a.published)
export const getAvailableAnimals = () => animals.filter((a) => a.available && a.published)
