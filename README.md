# BorregoReiBR

Portal editorial de ovinocultura e divulgação do criatório Borrego Rei (Teresina - PI).

## Stack
- React + Vite + TypeScript
- Tailwind CSS
- Lucide React
- React Router (BrowserRouter, rotas multipáginas)

## Desenvolvimento
```bash
npm install
npm run dev
```
Acesse: `http://127.0.0.1:5173/borregoreibr/`

## Build
```bash
npm run build
npm run preview
```
O build gera rotas estáticas (cada rota com `index.html`) + `404.html` para compatibilidade com GitHub Pages.

## Estrutura de conteúdo
- `src/data/site.ts` — dados do site, categorias e helper de mídia
- `src/data/articles.ts` — publicações/notícias (slug, categoria, destaque, status)
- `src/data/animals.ts` — estrutura para perfis de animais (sem dados fictícios)
- `src/data/gallery.ts` — itens da galeria

## Deploy
Workflow manual em `.github/workflows/deploy.yml` (GitHub Pages, `base: /borregoreibr/`). Não publicar sem revisão.
