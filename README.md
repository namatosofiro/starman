# Starman — Glossário TEPH / Bombeiros

> Chatbot de consulta ao glossário técnico para Técnicos de Emergência Pré-Hospitalar e Bombeiros portugueses.

Deployed em Vercel: **[starman.vercel.app](https://starman.vercel.app)**

---

## O que faz

Interface de chat para pesquisar termos técnicos do glossário TEPH/Bombeiros. O utilizador escreve uma abreviatura, termo ou descrição e recebe a definição, categoria e abreviaturas relacionadas.

- Pesquisa por termo, abreviatura ou descrição parcial
- Navegação por categorias
- Ícone Estrela da Vida como identidade visual
- Interface PT-PT

---

## Stack

| Componente | Tecnologia |
|-----------|-----------|
| Frontend | React + TypeScript (Vite) |
| Dados | `glossario.json` + índices locais |
| Deploy | Vercel |

---

## Desenvolvimento

```bash
cd app
npm install
npm run dev       # http://localhost:5173
```

### Sincronizar glossário

Se `glossario.json` (raiz) for actualizado, copiar para o app:

```bash
cd app
npm run sync      # copia ../glossario.json → src/data/glossario.json
```

### Build

```bash
cd app
npm run build     # dist/
npm run preview   # pré-visualizar build
```

---

## Estrutura

```
starman/
├── app/                    # Vite React app
│   ├── src/
│   │   ├── components/     # ChatMessage, SearchBar, QuickActions, StarOfLife
│   │   ├── hooks/          # useGlossario (pesquisa + índice)
│   │   └── data/           # glossario.json (copiado do sync)
│   └── vercel.json
├── glossario.json          # Fonte de verdade — termos TEPH/Bombeiros
├── index-abreviaturas.json # Índice de abreviaturas
└── index-categorias.json   # Índice de categorias
```

---

## Deploy

O deploy é automático via Vercel em cada push ao `main`. O `vercel.json` na pasta `app/` configura o build:

```json
{ "buildCommand": "npm run build", "outputDirectory": "dist" }
```

---

Desenvolvido pela [Eter Growth](https://etergrowth.com) — 2026
