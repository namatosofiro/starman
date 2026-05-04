# Handoff: main

**Ultimo autor:** Luís (via Vera/Claude)
**Data:** 2026-05-04
**Branch:** main (commit inicial)

## O que foi feito

Projecto criado de raiz como PWA React/TypeScript para glossário de emergência pré-hospitalar TEPH.
Migração completa de TAS/TAE → TEPH (220 termos, tipos TS, UI).
Rebrand para **Starman** com logo Estrela da Vida (SVG personalizado).

## Onde parou

App construída e `dist/` gerado. Sem deploy ainda.
Commit inicial a ser feito agora via handoff.

## Próximos passos

- [ ] Deploy (Netlify / Vercel / VPS — ainda não decidido)
- [ ] Actualizar icons PWA (icon-192.png, icon-512.png) com a Estrela da Vida (actualmente são ícones genéricos)
- [ ] Rever os 47 termos que eram TAE-only — podem precisar de revisão de conteúdo com a reestruturação INEM
- [ ] Adicionar campo `data_actualizacao` ao glossario.json
- [ ] Considerar modo offline-first testing no dispositivo real

## Bloqueios

Nenhum bloqueio técnico. Aguarda decisão sobre plataforma de deploy.

## Ficheiros principais

```
starman/
├── glossario.json               # 220 termos TEPH (fonte de verdade)
├── index-abreviaturas.json      # índice de abreviaturas
├── index-categorias.json        # índice de categorias
└── app/                         # PWA React/TS/Vite
    ├── src/
    │   ├── App.tsx              # layout principal, header Starman
    │   ├── components/
    │   │   ├── StarOfLife.tsx   # logo SVG Estrela da Vida
    │   │   ├── ChatMessage.tsx  # welcome + resultados
    │   │   ├── TermCard.tsx     # card de termo com badge TEPH
    │   │   ├── QuickActions.tsx # atalhos por categoria
    │   │   └── SearchBar.tsx    # barra de pesquisa
    │   ├── hooks/useGlossario.ts
    │   ├── utils/search.ts      # Fuse.js fuzzy search
    │   └── types/index.ts       # Termo, GlossarioData, Message
    ├── public/favicon.svg       # Estrela da Vida SVG
    ├── vite.config.ts           # PWA manifest (nome: Starman)
    └── dist/                    # build pronto para deploy
```

## Stack

React 19 + TypeScript + Vite 8 + TailwindCSS 4 + Fuse.js + VitePWA
