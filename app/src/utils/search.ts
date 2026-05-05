import Fuse from 'fuse.js'
import type { Termo } from '../types'

const FUSE_OPTIONS = {
  keys: [
    { name: 'termo', weight: 0.4 },
    { name: 'abreviatura', weight: 0.35 },
    { name: 'termos_relacionados', weight: 0.15 },
    { name: 'definicao', weight: 0.07 },
    { name: 'detalhes', weight: 0.03 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
  ignoreLocation: true,
}

export function buildIndex(termos: Termo[]) {
  return new Fuse(termos, FUSE_OPTIONS)
}

export function search(
  fuse: Fuse<Termo>,
  query: string,
  filtros?: { categoria?: string; nivel?: 'Bombeiro' }
): Termo[] {
  const q = query.trim()
  if (!q) return []

  let resultados = fuse.search(q).map((r) => r.item)

  if (filtros?.categoria) {
    resultados = resultados.filter((t) => t.categoria === filtros.categoria)
  }
  if (filtros?.nivel) {
    resultados = resultados.filter((t) => t.nivel.includes(filtros.nivel!))
  }

  return resultados.slice(0, 8)
}

export function getByCategoria(termos: Termo[], categoria: string): Termo[] {
  return termos.filter((t) => t.categoria === categoria)
}

export function getCategorias(termos: Termo[]): string[] {
  return [...new Set(termos.map((t) => t.categoria))].sort()
}
