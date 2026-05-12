import { SHORTCUTS } from '../data'
import type { ViewScreen } from '../types'

interface Props {
  onNavigate: (screen: ViewScreen) => void
}

export default function HomeScreen({ onNavigate }: Props) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-950">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            ✦
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">Manual TEPH</h1>
            <p className="text-gray-400 text-xs">Emergência Pré-Hospitalar</p>
          </div>
        </div>
      </div>

      {/* Emergency Shortcuts */}
      <div className="px-4 pb-2">
        <h2 className="text-gray-300 text-xs font-semibold uppercase tracking-widest mb-3">
          Acesso Rápido
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {SHORTCUTS.map((shortcut) => (
            <button
              key={shortcut.id}
              onClick={() =>
                onNavigate({
                  view: 'protocol',
                  sectionId: shortcut.sectionId,
                  protocolId: shortcut.protocolId ?? shortcut.sectionId,
                })
              }
              className="bg-gray-800 hover:bg-gray-700 active:scale-95 rounded-xl p-3 flex flex-col items-center gap-1 transition-all min-h-[80px] justify-center border border-gray-700"
            >
              <span className="text-2xl">{shortcut.emoji}</span>
              <span className="text-white text-xs font-semibold text-center leading-tight">
                {shortcut.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick access to scales */}
      <div className="px-4 pb-4 mt-2">
        <h2 className="text-gray-300 text-xs font-semibold uppercase tracking-widest mb-3">
          Escalas Rápidas
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { id: 'gcs', label: 'GCS', emoji: '🧠' },
            { id: 'fast', label: 'FAST+', emoji: '⚡' },
            { id: 'apgar', label: 'APGAR', emoji: '👶' },
            { id: 'vas', label: 'Dor EVA', emoji: '😣' },
            { id: 'retts', label: 'RETTS', emoji: '🏷️' },
          ].map((scale) => (
            <button
              key={scale.id}
              onClick={() => onNavigate({ view: 'scale', scaleId: scale.id })}
              className="flex-shrink-0 bg-teal-900/50 border border-teal-700/50 rounded-xl px-4 py-3 flex flex-col items-center gap-1 min-w-[72px] active:scale-95 transition-all"
            >
              <span className="text-xl">{scale.emoji}</span>
              <span className="text-teal-300 text-xs font-medium">{scale.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* INEM banner */}
      <div className="mx-4 mb-6 bg-blue-950/60 border border-blue-800/40 rounded-xl p-3">
        <p className="text-blue-300 text-xs">
          <span className="font-semibold">ℹ️ Nota:</span> Este manual é um auxiliar de memória. Seguir sempre os protocolos institucionais e orientações do CODU.
        </p>
      </div>
    </div>
  )
}
