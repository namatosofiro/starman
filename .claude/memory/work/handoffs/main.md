# Handoff: main

**Ultimo autor:** Luís (via Vera/Claude)
**Data:** 2026-05-05
**Branch:** main

## O que foi feito

Projecto criado de raiz como PWA React/TypeScript para glossário de emergência pré-hospitalar.
Deploy para Vercel concluído com fix de compatibilidade (`vite-plugin-pwa` vs Vite 8).
Rebrand completo: todas as referências a TEPH substituídas por Bombeiros (220 termos + UI + tipos TS).

## Onde parou

App em produção: https://app-flame-three-61.vercel.app
Projecto Vercel: `etergrowths-projects/app`
Alterações da sessão ainda por commitar (TEPH → Bombeiros + ficheiros Vercel).

## Próximos passos

- [ ] Commit das alterações desta sessão (`TEPH → Bombeiros` + `vercel.json`, `.npmrc`)
- [ ] Domínio personalizado (ex: starman.etergrowth.com) — configurar nas Vercel Settings
- [ ] Actualizar icons PWA (icon-192.png, icon-512.png) com a Estrela da Vida (actualmente são ícones genéricos PNG)
- [ ] Rever os termos que eram TAE-only — podem precisar de revisão de conteúdo com a reestruturação INEM
- [ ] Adicionar campo `data_actualizacao` ao glossario.json
- [ ] Considerar modo offline-first testing num dispositivo real

## Bloqueios

Nenhum bloqueio técnico.

## Ficheiros principais

```
starman/
├── glossario.json                   # 220 termos Bombeiros (fonte de verdade)
├── index-abreviaturas.json          # índice de abreviaturas
├── index-categorias.json            # índice de categorias
└── app/
    ├── vercel.json                  # config deploy Vercel (rewrites SPA, buildCommand null)
    ├── .npmrc                       # legacy-peer-deps=true (fix vite-plugin-pwa vs Vite 8)
    ├── src/
    │   ├── App.tsx                  # layout principal, badge "Bombeiros"
    │   ├── components/
    │   │   ├── StarOfLife.tsx       # logo SVG Estrela da Vida
    │   │   ├── ChatMessage.tsx      # welcome "para Bombeiros"
    │   │   ├── TermCard.tsx         # card de termo
    │   │   ├── QuickActions.tsx     # atalhos por categoria
    │   │   └── SearchBar.tsx        # barra de pesquisa
    │   ├── hooks/useGlossario.ts    # filtro nivel: 'Bombeiro'
    │   ├── utils/search.ts          # filtro nivel: 'Bombeiro'
    │   └── types/index.ts           # tipo nivel: 'Bombeiro'[]
    ├── public/favicon.svg           # Estrela da Vida SVG
    └── vite.config.ts               # PWA "para Bombeiros"
```

## Stack

React 19 + TypeScript + Vite 8 + TailwindCSS 4 + Fuse.js + VitePWA

## Deploy

- Plataforma: Vercel (`etergrowths-projects/app`)
- URL produção: https://app-flame-three-61.vercel.app
- Alias: https://app-flame-three-61.vercel.app
- Comando deploy: `cd app && npx vercel --prod`
- Fix necessário: `.npmrc` com `legacy-peer-deps=true`
