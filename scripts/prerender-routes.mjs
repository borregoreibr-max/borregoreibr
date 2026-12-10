import { cpSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dist = resolve(__dirname, '..', 'dist')
const index = resolve(dist, 'index.html')
if (!existsSync(index)) {
  console.error('dist/index.html not found')
  process.exit(1)
}

const routes = [
  'sobre','contato','pesquisa','noticias','estrutura','rebanho',
  'rebanho/reprodutores','rebanho/matrizes','rebanho/borregos',
  'borrego-rei','nascimentos','genetica','manejo','ovinocultura','vendas','galeria',
]

const articles = [
  'conheca-de-perto-o-universo-do-borrego-rei',
  'conheca-nosso-rebanho',
  'por-dentro-da-nossa-estrutura',
  'a-rotina-dos-ovinos-no-borrego-rei',
  'alimentacao-com-cuidado-e-qualidade',
  'conheca-nossa-propriedade',
  'o-borrego-rei-em-imagens',
  'ovinos-no-aprisco-cuidado-e-acompanhamento',
]
for (const s of articles) routes.push(`noticias/${s}`)

const gallery = [
  'vista-aerea-do-sitio','area-verde','instalacoes-do-criatorio','ovinos-no-aprisco',
  'rebanho-em-area-externa','manejo-do-rebanho','ovino-em-destaque','ovino-no-gramado',
  'momento-de-repouso','alimentacao-do-rebanho','vista-aerea-ampla',
]
for (const s of gallery) routes.push(`galeria/${s}`)

for (const r of routes) {
  const dir = resolve(dist, r)
  mkdirSync(dir, { recursive: true })
  cpSync(index, resolve(dir, 'index.html'))
}
cpSync(index, resolve(dist, '404.html'))
console.log(`Prerendered ${routes.length} routes + 404.html`)
