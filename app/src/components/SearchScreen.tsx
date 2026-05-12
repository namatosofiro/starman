import { useRef } from 'react'
import { useSearch } from '../hooks/useSearch'
import type { ViewScreen } from '../types'

interface Props {
  onNavigate: (screen: ViewScreen) => void
}

const typeIcon: Record<string, string> = {
  protocol: '📋',
  drug: '💊',
  scale: '📊',
  procedure: '🛠️',
}

const typeLabel: Record<string, string> = {
  protocol: 'Protocolo',
  drug: 'Fármaco',
  scale: 'Escala',
  procedure: 'Procedimento',
}

const typeColor: Record<string, string> = {
  protocol: 'text-blue-400',
  drug: 'text-green-400',
  scale: 'text-teal-400',
  procedure: 'text-amber-400',
}

export default function SearchScreen({ onNavigate }: Props) {
  const { query, setQuery, results } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleResultClick = (result: ReturnType<typeof useSearch>['results'][0]) => {
    if (result.type === 'protocol') {
      onNavigate({ view: 'protocol', sectionId: result.sectionId ?? '', protocolId: result.id })
    } else if (result.type === 'drug') {
      onNavigate({ view: 'drug', drugId: result.id })
    } else if (result.type === 'scale') {
      onNavigate({ view: 'scale', scaleId: result.id })
    } else if (result.type === 'procedure') {
      onNavigate({ view: 'procedure', procedureId: result.id })
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800">
        <h1 className="text-white font-bold text-lg mb-3">Pesquisa Global</h1>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Protocolo, fármaco, escala..."
            autoFocus
            className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-500"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg min-w-[32px] min-h-[32px] flex items-center justify-center"
            >
              ✕
            </button>
          )}
        </div>
        {query && (
          <p className="text-gray-500 text-xs mt-2">{results.length} resultado{results.length !== 1 ? 's' : ''}</p>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {!query && (
          <div className="px-4 py-6 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-400 text-sm">Pesquise protocolos, fármacos, escalas e procedimentos</p>
            <p className="text-gray-600 text-xs mt-2">Ex: "RCP", "AVC", "adrenalina", "GCS"</p>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-gray-500 text-sm">Sem resultados para "{query}"</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="px-4 py-3 space-y-1.5">
            {results.map((result) => (
              <button
                key={`${result.type}-${result.id}`}
                onClick={() => handleResultClick(result)}
                className="w-full text-left bg-gray-800 hover:bg-gray-750 active:bg-gray-700 rounded-xl p-4 flex items-center gap-3 border border-gray-700/50 transition-all"
              >
                <span className="text-xl flex-shrink-0">{typeIcon[result.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium leading-snug truncate">{result.title}</p>
                  {result.subtitle && (
                    <p className="text-gray-400 text-xs mt-0.5 truncate">{result.subtitle}</p>
                  )}
                </div>
                <span className={`text-xs font-medium flex-shrink-0 ${typeColor[result.type]}`}>
                  {typeLabel[result.type]}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
