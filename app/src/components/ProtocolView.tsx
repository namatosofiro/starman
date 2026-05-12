import { getProtocolById } from '../data'
import { useBookmarks } from '../hooks/useBookmarks'
import type { ViewScreen } from '../types'

interface Props {
  protocolId: string
  onBack: () => void
  onNavigate: (screen: ViewScreen) => void
}

const meioBadge: Record<string, string> = {
  SBV: 'bg-green-900/60 text-green-300 border-green-700/40',
  SIV: 'bg-blue-900/60 text-blue-300 border-blue-700/40',
  VMER: 'bg-purple-900/60 text-purple-300 border-purple-700/40',
  TODOS: 'bg-gray-800 text-gray-300 border-gray-600/40',
}

export default function ProtocolView({ protocolId, onBack }: Props) {
  const protocol = getProtocolById(protocolId)
  const { isBookmarked, toggleBookmark } = useBookmarks()

  if (!protocol) {
    return (
      <div className="flex-1 flex flex-col bg-gray-950">
        <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
          <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
            ‹ Voltar
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Protocolo não encontrado</p>
        </div>
      </div>
    )
  }

  const bookmarked = isBookmarked(protocol.id)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-start gap-3">
        <button
          onClick={onBack}
          className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center flex-shrink-0"
        >
          ‹ Voltar
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-white font-bold text-base leading-tight">{protocol.title}</h1>
          {protocol.subtitle && (
            <p className="text-gray-400 text-xs mt-0.5 leading-tight">{protocol.subtitle}</p>
          )}
          {protocol.meio && (
            <span
              className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                meioBadge[protocol.meio] ?? meioBadge.TODOS
              }`}
            >
              {protocol.meio}
            </span>
          )}
        </div>
        <button
          onClick={() =>
            toggleBookmark({
              id: protocol.id,
              type: 'protocol',
              title: protocol.title,
              sectionId: protocol.sectionId,
            })
          }
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-xl flex-shrink-0"
          aria-label={bookmarked ? 'Remover favorito' : 'Adicionar favorito'}
        >
          {bookmarked ? '⭐' : '☆'}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Alertas */}
        {protocol.alertas && protocol.alertas.length > 0 && (
          <div className="bg-red-950/60 border border-red-700/40 rounded-xl p-3">
            <p className="text-red-400 text-xs font-bold uppercase tracking-wide mb-2">⚠️ Atenção</p>
            {protocol.alertas.map((alerta, i) => (
              <p key={i} className="text-red-200 text-xs leading-relaxed">
                {alerta}
              </p>
            ))}
          </div>
        )}

        {/* Steps */}
        <div className="space-y-1.5">
          {protocol.steps.map((step) => (
            <div
              key={step.step}
              className={`rounded-xl p-3 flex gap-3 items-start ${
                step.warning
                  ? 'bg-amber-950/60 border border-amber-700/40'
                  : step.important
                  ? 'bg-blue-950/60 border border-blue-700/40'
                  : 'bg-gray-800/80 border border-gray-700/30'
              }`}
            >
              <span
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  step.warning
                    ? 'bg-amber-700 text-amber-100'
                    : step.important
                    ? 'bg-blue-700 text-blue-100'
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                {step.step}
              </span>
              <p
                className={`text-sm leading-relaxed flex-1 ${
                  step.warning
                    ? 'text-amber-200'
                    : step.important
                    ? 'text-blue-100 font-medium'
                    : 'text-gray-200'
                }`}
              >
                {step.text}
              </p>
            </div>
          ))}
        </div>

        {/* Notes */}
        {protocol.notes && protocol.notes.length > 0 && (
          <div className="bg-gray-800/60 border border-gray-700/30 rounded-xl p-3">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wide mb-2">📝 Notas</p>
            <ul className="space-y-1">
              {protocol.notes.map((note, i) => (
                <li key={i} className="text-gray-300 text-xs leading-relaxed flex gap-2">
                  <span className="text-gray-600 flex-shrink-0">•</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        {protocol.tags && protocol.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {protocol.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-gray-800 text-gray-400 rounded-full px-2 py-0.5 border border-gray-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
