import { useMemo, useState, useCallback } from 'react'
import Fuse from 'fuse.js'
import { ALL_PROTOCOLS, DRUGS, SCALES, PROCEDURES } from '../data'

export type SearchResultType = 'protocol' | 'drug' | 'scale' | 'procedure'

export interface SearchResult {
  type: SearchResultType
  id: string
  title: string
  subtitle?: string
  sectionId?: string
  tags?: string[]
  score?: number
}

export function useSearch() {
  const [query, setQuery] = useState('')

  const protocolFuse = useMemo(
    () =>
      new Fuse(ALL_PROTOCOLS, {
        keys: ['title', 'subtitle', 'tags', 'steps.text', 'notes', 'alertas'],
        threshold: 0.35,
        includeScore: true,
      }),
    []
  )

  const drugFuse = useMemo(
    () =>
      new Fuse(DRUGS, {
        keys: ['name', 'classe', 'indicacoes', 'notas'],
        threshold: 0.35,
        includeScore: true,
      }),
    []
  )

  const scaleFuse = useMemo(
    () =>
      new Fuse(SCALES, {
        keys: ['name', 'abbreviation', 'description'],
        threshold: 0.3,
        includeScore: true,
      }),
    []
  )

  const procedureFuse = useMemo(
    () =>
      new Fuse(PROCEDURES, {
        keys: ['title', 'indicacoes', 'steps.text'],
        threshold: 0.35,
        includeScore: true,
      }),
    []
  )

  const search = useCallback(
    (q: string): SearchResult[] => {
      if (!q.trim()) return []

      const protocols = protocolFuse.search(q).map(
        (r): SearchResult => ({
          type: 'protocol',
          id: r.item.id,
          title: r.item.title,
          subtitle: r.item.subtitle,
          sectionId: r.item.sectionId,
          tags: r.item.tags,
          score: r.score,
        })
      )

      const drugs = drugFuse.search(q).map(
        (r): SearchResult => ({
          type: 'drug',
          id: r.item.id,
          title: r.item.name,
          subtitle: r.item.classe,
          sectionId: 'farmacologia',
          score: r.score,
        })
      )

      const scales = scaleFuse.search(q).map(
        (r): SearchResult => ({
          type: 'scale',
          id: r.item.id,
          title: r.item.name,
          subtitle: r.item.abbreviation,
          sectionId: 'escalas',
          score: r.score,
        })
      )

      const procedures = procedureFuse.search(q).map(
        (r): SearchResult => ({
          type: 'procedure',
          id: r.item.id,
          title: r.item.title,
          sectionId: 'procedimentos',
          score: r.score,
        })
      )

      return [...protocols, ...drugs, ...scales, ...procedures]
        .sort((a, b) => (a.score ?? 1) - (b.score ?? 1))
        .slice(0, 30)
    },
    [protocolFuse, drugFuse, scaleFuse, procedureFuse]
  )

  const results = useMemo(() => search(query), [query, search])

  return { query, setQuery, results, search }
}
