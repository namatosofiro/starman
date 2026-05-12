import { useState } from 'react'
import { SCALES } from '../data'
import { useBookmarks } from '../hooks/useBookmarks'

interface Props {
  scaleId: string
  onBack: () => void
}

const severityStyles: Record<string, string> = {
  green: 'bg-green-900/60 border-green-600/40 text-green-300',
  yellow: 'bg-yellow-900/60 border-yellow-600/40 text-yellow-300',
  orange: 'bg-orange-900/60 border-orange-600/40 text-orange-300',
  red: 'bg-red-900/60 border-red-600/40 text-red-300',
  blue: 'bg-blue-900/60 border-blue-600/40 text-blue-300',
}

export default function ScaleCalculator({ scaleId, onBack }: Props) {
  const scale = SCALES.find((s) => s.id === scaleId)
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const [selections, setSelections] = useState<Record<string, number>>({})

  if (!scale) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950">
        <p className="text-gray-500">Escala não encontrada</p>
      </div>
    )
  }

  const total = Object.values(selections).reduce((s, v) => s + v, 0)
  const allSelected = scale.components.every((c) => selections[c.id] !== undefined)
  const interpretation = allSelected
    ? scale.interpretations.find((i) => total >= i.min && total <= i.max)
    : null

  const bookmarked = isBookmarked(scale.id)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-start gap-3">
        <button
          onClick={onBack}
          className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center flex-shrink-0"
        >
          ‹ Voltar
        </button>
        <div className="flex-1">
          <h1 className="text-white font-bold text-base leading-tight">{scale.name}</h1>
          <p className="text-teal-400 text-xs font-medium">{scale.abbreviation}</p>
        </div>
        <button
          onClick={() =>
            toggleBookmark({ id: scale.id, type: 'scale', title: scale.name, sectionId: 'escalas' })
          }
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-xl"
        >
          {bookmarked ? '⭐' : '☆'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        <p className="text-gray-400 text-xs leading-relaxed">{scale.description}</p>

        {/* Score Display */}
        {allSelected && interpretation && (
          <div className={`rounded-xl border p-4 text-center ${severityStyles[interpretation.severity]}`}>
            <p className="text-3xl font-bold">{total}</p>
            <p className="text-lg font-bold mt-1">{interpretation.label}</p>
            <p className="text-xs mt-1 opacity-90">{interpretation.description}</p>
          </div>
        )}

        {/* Components */}
        {scale.components.map((component) => (
          <div key={component.id}>
            <p className="text-white font-semibold text-sm mb-2">{component.label}</p>
            <div className="space-y-1">
              {component.options.map((opt) => {
                const selected = selections[component.id] === opt.value
                return (
                  <button
                    key={opt.label}
                    onClick={() =>
                      setSelections((prev) => ({ ...prev, [component.id]: opt.value }))
                    }
                    className={`w-full text-left rounded-xl px-4 py-3 flex items-center justify-between transition-all border ${
                      selected
                        ? 'bg-blue-800 border-blue-500 text-white'
                        : 'bg-gray-800 border-gray-700/50 text-gray-300 active:bg-gray-700'
                    }`}
                  >
                    <span className="text-sm leading-tight flex-1">{opt.label}</span>
                    <span
                      className={`ml-2 font-bold text-sm flex-shrink-0 ${
                        selected ? 'text-blue-200' : 'text-gray-500'
                      }`}
                    >
                      {opt.value}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        {/* Reset */}
        {Object.keys(selections).length > 0 && (
          <button
            onClick={() => setSelections({})}
            className="w-full py-3 text-gray-400 text-sm border border-gray-700 rounded-xl active:bg-gray-800"
          >
            ↺ Limpar
          </button>
        )}

        {/* Notes */}
        {scale.notes && scale.notes.length > 0 && (
          <div className="bg-gray-800/60 border border-gray-700/30 rounded-xl p-3">
            <p className="text-gray-400 text-xs font-bold mb-2">📝 Notas</p>
            {scale.notes.map((note, i) => (
              <p key={i} className="text-gray-300 text-xs leading-relaxed">• {note}</p>
            ))}
          </div>
        )}

        {/* Interpretations table */}
        <div className="bg-gray-800/60 border border-gray-700/30 rounded-xl p-3">
          <p className="text-gray-400 text-xs font-bold mb-2">Interpretação</p>
          <div className="space-y-1.5">
            {scale.interpretations.map((interp, i) => (
              <div key={i} className={`rounded-lg px-3 py-2 border text-xs ${severityStyles[interp.severity]}`}>
                <span className="font-semibold">{interp.min}–{interp.max}: {interp.label}</span>
                <span className="opacity-80 ml-2">{interp.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
