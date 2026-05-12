import { useBookmarks } from '../hooks/useBookmarks'
import type { ViewScreen } from '../types'

interface Props {
  onNavigate: (screen: ViewScreen) => void
}

const typeIcon: Record<string, string> = {
  protocol: '📋',
  drug: '💊',
  scale: '📊',
  procedure: '🛠️',
  term: '📖',
}

export default function FavoritesScreen({ onNavigate }: Props) {
  const { bookmarks, removeBookmark } = useBookmarks()

  const handleOpen = (b: ReturnType<typeof useBookmarks>['bookmarks'][0]) => {
    if (b.type === 'protocol') {
      onNavigate({ view: 'protocol', sectionId: b.sectionId ?? '', protocolId: b.id })
    } else if (b.type === 'drug') {
      onNavigate({ view: 'drug', drugId: b.id })
    } else if (b.type === 'scale') {
      onNavigate({ view: 'scale', scaleId: b.id })
    } else if (b.type === 'procedure') {
      onNavigate({ view: 'procedure', procedureId: b.id })
    }
  }

  const sorted = [...bookmarks].sort((a, b) => b.timestamp - a.timestamp)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-5 pb-3 border-b border-gray-800">
        <h1 className="text-white font-bold text-lg">Favoritos</h1>
        <p className="text-gray-400 text-xs mt-0.5">{bookmarks.length} guardado{bookmarks.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {bookmarks.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-4xl mb-3">⭐</p>
            <p className="text-gray-400 text-sm">Ainda sem favoritos</p>
            <p className="text-gray-600 text-xs mt-2">
              Carrega na ☆ em qualquer protocolo, fármaco ou escala
            </p>
          </div>
        ) : (
          <div className="px-4 py-3 space-y-1.5">
            {sorted.map((b) => (
              <div
                key={b.id}
                className="bg-gray-800 rounded-xl border border-gray-700/50 flex items-center"
              >
                <button
                  onClick={() => handleOpen(b)}
                  className="flex-1 flex items-center gap-3 p-4 text-left"
                >
                  <span className="text-xl flex-shrink-0">{typeIcon[b.type]}</span>
                  <p className="text-white text-sm font-medium leading-snug">{b.title}</p>
                </button>
                <button
                  onClick={() => removeBookmark(b.id)}
                  className="min-w-[48px] min-h-[48px] flex items-center justify-center text-gray-500 active:text-red-400"
                  aria-label="Remover"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
