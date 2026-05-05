import { useMemo } from 'react'
import type Fuse from 'fuse.js'
import glossarioData from '../data/glossario.json'
import type { Termo, GlossarioData } from '../types'
import { buildIndex, search, getByCategoria, getCategorias } from '../utils/search'

const data = glossarioData as GlossarioData

export function useGlossario() {
  const fuse: Fuse<Termo> = useMemo(() => buildIndex(data.termos), [])
  const categorias = useMemo(() => getCategorias(data.termos), [])

  const pesquisar = (query: string, nivel?: 'Bombeiro'): Termo[] => {
    // pesquisa exacta por abreviatura primeiro
    const upper = query.toUpperCase().trim()
    const exacto = data.termos.filter(
      (t) => t.abreviatura?.toUpperCase() === upper
    )
    if (exacto.length > 0) return exacto.slice(0, 8)

    // pesquisa por categoria exacta
    const isCat = categorias.find(
      (c) => c.toLowerCase() === query.toLowerCase()
    )
    if (isCat) return getByCategoria(data.termos, isCat)

    // fuzzy
    return search(fuse, query, nivel ? { nivel } : undefined)
  }

  return { pesquisar, categorias, total: data.termos.length }
}
