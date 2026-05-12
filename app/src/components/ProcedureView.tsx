import { PROCEDURES } from '../data'
import { useBookmarks } from '../hooks/useBookmarks'

interface Props {
  procedureId: string
  onBack: () => void
}

export default function ProcedureView({ procedureId, onBack }: Props) {
  const proc = PROCEDURES.find((p) => p.id === procedureId)
  const { isBookmarked, toggleBookmark } = useBookmarks()

  if (!proc) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950">
        <p className="text-gray-500">Procedimento não encontrado</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-start gap-3">
        <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center flex-shrink-0">
          ‹ Voltar
        </button>
        <div className="flex-1">
          <h1 className="text-white font-bold text-base">🛠️ {proc.title}</h1>
        </div>
        <button
          onClick={() => toggleBookmark({ id: proc.id, type: 'procedure', title: proc.title, sectionId: 'procedimentos' })}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-xl"
        >
          {isBookmarked(proc.id) ? '⭐' : '☆'}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <div className="bg-gray-800 rounded-xl p-3">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">Indicações</p>
          {proc.indicacoes.map((ind, i) => (
            <p key={i} className="text-gray-200 text-sm flex gap-2">
              <span className="text-amber-400 flex-shrink-0">→</span>{ind}
            </p>
          ))}
        </div>
        {proc.material && (
          <div className="bg-gray-800 rounded-xl p-3">
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">Material Necessário</p>
            <ul className="space-y-1">
              {proc.material.map((m, i) => (
                <li key={i} className="text-gray-200 text-sm flex gap-2">
                  <span className="text-gray-500 flex-shrink-0">•</span>{m}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="space-y-1.5">
          {proc.steps.map((step) => (
            <div
              key={step.step}
              className={`rounded-xl p-3 flex gap-3 items-start ${
                step.warning ? 'bg-amber-950/60 border border-amber-700/40' :
                step.important ? 'bg-blue-950/60 border border-blue-700/40' :
                'bg-gray-800/80 border border-gray-700/30'
              }`}
            >
              <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step.warning ? 'bg-amber-700 text-amber-100' :
                step.important ? 'bg-blue-700 text-blue-100' :
                'bg-gray-700 text-gray-300'
              }`}>{step.step}</span>
              <p className={`text-sm leading-relaxed flex-1 ${
                step.warning ? 'text-amber-200' : step.important ? 'text-blue-100 font-medium' : 'text-gray-200'
              }`}>{step.text}</p>
            </div>
          ))}
        </div>
        {proc.notas && proc.notas.length > 0 && (
          <div className="bg-gray-800/60 border border-gray-700/30 rounded-xl p-3">
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">📝 Notas</p>
            {proc.notas.map((n, i) => (
              <p key={i} className="text-gray-300 text-xs leading-relaxed">• {n}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
