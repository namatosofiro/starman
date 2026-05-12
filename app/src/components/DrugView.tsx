import { DRUGS } from '../data'
import { useBookmarks } from '../hooks/useBookmarks'

interface Props {
  drugId: string
  onBack: () => void
}

export default function DrugView({ drugId, onBack }: Props) {
  const drug = DRUGS.find((d) => d.id === drugId)
  const { isBookmarked, toggleBookmark } = useBookmarks()

  if (!drug) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950">
        <p className="text-gray-500">Fármaco não encontrado</p>
      </div>
    )
  }

  const bookmarked = isBookmarked(drug.id)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-start gap-3">
        <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center flex-shrink-0">
          ‹ Voltar
        </button>
        <div className="flex-1">
          <h1 className="text-white font-bold text-base">💊 {drug.name}</h1>
          <p className="text-green-400 text-xs mt-0.5">{drug.classe}</p>
        </div>
        <button
          onClick={() => toggleBookmark({ id: drug.id, type: 'drug', title: drug.name, sectionId: 'farmacologia' })}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-xl"
        >
          {bookmarked ? '⭐' : '☆'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Via */}
        <div className="bg-gray-800 rounded-xl p-3">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-1">Via Admin.</p>
          <p className="text-white text-sm">{drug.viaAdmin}</p>
        </div>

        {/* Indicações */}
        <div className="bg-gray-800 rounded-xl p-3">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">Indicações</p>
          <ul className="space-y-1">
            {drug.indicacoes.map((ind, i) => (
              <li key={i} className="text-gray-200 text-sm flex gap-2">
                <span className="text-green-500 flex-shrink-0">✓</span>{ind}
              </li>
            ))}
          </ul>
        </div>

        {/* Doses */}
        <div className="bg-blue-950/60 border border-blue-700/40 rounded-xl p-3">
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-wide mb-2">Dose Adulto</p>
          <p className="text-white text-sm leading-relaxed">{drug.doseAdulto}</p>
          {drug.dosePediatrica && (
            <>
              <p className="text-pink-300 text-xs font-semibold uppercase tracking-wide mt-3 mb-1">Dose Pediátrica</p>
              <p className="text-white text-sm leading-relaxed">{drug.dosePediatrica}</p>
            </>
          )}
        </div>

        {/* Contraindicações */}
        <div className="bg-red-950/60 border border-red-700/40 rounded-xl p-3">
          <p className="text-red-400 text-xs font-semibold uppercase tracking-wide mb-2">⚠️ Contraindicações</p>
          <ul className="space-y-1">
            {drug.contraindicacoes.map((ci, i) => (
              <li key={i} className="text-red-200 text-sm flex gap-2">
                <span className="text-red-500 flex-shrink-0">✕</span>{ci}
              </li>
            ))}
          </ul>
        </div>

        {/* Notas */}
        {drug.notas && drug.notas.length > 0 && (
          <div className="bg-gray-800/60 border border-gray-700/30 rounded-xl p-3">
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">📝 Notas</p>
            <ul className="space-y-1">
              {drug.notas.map((n, i) => (
                <li key={i} className="text-gray-300 text-xs leading-relaxed">• {n}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
