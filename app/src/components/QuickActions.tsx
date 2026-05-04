interface Props {
  onAction: (query: string) => void
}

const ACOES = [
  { label: '🫀 SBV / RCP', query: 'SBV' },
  { label: '⚡ SAV', query: 'SAV' },
  { label: '🚑 Protocolos INEM', query: 'Protocolos INEM' },
  { label: '🩸 Trauma', query: 'Trauma' },
  { label: '💊 Farmacologia', query: 'Farmacologia' },
  { label: '🧠 Neurologia', query: 'Neurologia' },
  { label: '❤️ Cardiologia', query: 'Cardiologia' },
  { label: '🫁 Respiratório', query: 'Respiratório' },
  { label: '🔴 Sintomatologia', query: 'Sintomatologia' },
  { label: '🧒 Pediátrico', query: 'Pediátrico' },
  { label: '🤰 Obstétrico', query: 'Obstétrico' },
  { label: '⚖️ Triagem', query: 'Triagem' },
]

export default function QuickActions({ onAction }: Props) {
  return (
    <div className="px-4 pb-2">
      <p className="text-slate-500 text-xs mb-2">Pesquisa rápida por categoria:</p>
      <div className="flex gap-2 flex-wrap">
        {ACOES.map((a) => (
          <button
            key={a.query}
            onClick={() => onAction(a.query)}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:border-red-500 hover:text-red-400 transition-colors"
          >
            {a.label}
          </button>
        ))}
      </div>
    </div>
  )
}
