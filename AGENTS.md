# AGENTS.md

## Projeto
BorregoReiBR — portal editorial de ovinocultura do criatório Borrego Rei (Teresina-PI).

## Comandos
- Instalar: `npm install`
- Dev: `npm run dev` (http://127.0.0.1:5173/borregoreibr/)
- Build: `npm run build` (tsc + vite + prerender de rotas)
- Lint: `npm run lint`

## Convenções
- Stack: React + Vite + TypeScript + Tailwind + lucide-react + react-router-dom.
- Base path obrigatório: `/borregoreibr/` (Vite `base` e Router `basename`).
- Não inventar informações (animais, preços, contatos, notícias, raças). Usar apenas dados confirmados.
- Imagens reais em `public/media/`; nunca imagens genéricas.
- Conteúdo editorial orientado a dados em `src/data/`.
- Rotas multipáginas reais (não landing page de rolagem); cada rota deve ter `index.html` no build.
- Não usar áudio/vídeo embutido, banco de dados, auth ou serviços pagos.
- Não fazer push/publicar sem pedido explícito.
