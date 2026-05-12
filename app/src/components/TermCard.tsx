import type { Termo } from '../types'

const CATEGORIA_CORES: Record<string, string> = {
  'SBV': 'bg-green-900/50 text-green-300 border-green-700',
  'SAV': 'bg-blue-900/50 text-blue-300 border-blue-700',
  'Trauma': 'bg-orange-900/50 text-orange-300 border-orange-700',
  'Farmacologia': 'bg-purple-900/50 text-purple-300 border-purple-700',
  'Equipamentos': 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
  'Triagem': 'bg-pink-900/50 text-pink-300 border-pink-700',
  'Avaliação': 'bg-cyan-900/50 text-cyan-300 border-cyan-700',
  'Cardiologia': 'bg-red-900/50 text-red-300 border-red-700',
  'Neurologia': 'bg-indigo-900/50 text-indigo-300 border-indigo-700',
  'Respiratório': 'bg-teal-900/50 text-teal-300 border-teal-700',
  'Metabólico': 'bg-amber-900/50 text-amber-300 border-amber-700',
  'Pediátrico': 'bg-rose-900/50 text-rose-300 border-rose-700',
  'Obstétrico': 'bg-fuchsia-900/50 text-fuchsia-300 border-fuchsia-700',
  'Comunicações': 'bg-sky-900/50 text-sky-300 border-sky-700',
  'Sintomatologia': 'bg-lime-900/50 text-lime-300 border-lime-700',
  'Protocolos INEM': 'bg-red-950/80 text-red-200 border-red-600',
}

interface Props {
  termo: Termo
  onRelacionado: (t: string) => void
}

export default function TermCard({ termo, onRelacionado }: Props) {
  const cor = CATEGORIA_CORES[termo.categoria] ?? 'bg-slate-800 text-slate-300 border-slate-600'

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div>
          <h3 className="text-white font-semibold text-base leading-tight">
            {termo.termo}
          </h3>
          {termo.abreviatura && (
            <span className="text-slate-400 text-sm font-mono">{termo.abreviatura}</span>
          )}
        </div>
        <div className="flex gap-1.5 flex-wrap justify-end">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cor}`}>
            {termo.categoria}
          </span>
          {(termo.nivel ?? []).map((n) => (
            <span
              key={n}
              className="text-xs px-2 py-0.5 rounded-full border font-medium bg-red-900/40 text-red-300 border-red-700"
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      {/* Definição */}
      <p className="text-slate-300 text-sm leading-relaxed">{termo.definicao}</p>

      {/* Detalhes */}
      {termo.detalhes && (
        <div className="bg-slate-900/60 rounded-lg p-3 border-l-2 border-red-500">
          <p className="text-slate-400 text-xs leading-relaxed">{termo.detalhes}</p>
        </div>
      )}

      {/* Termos relacionados */}
      {termo.termos_relacionados.length > 0 && (
        <div>
          <p className="text-slate-500 text-xs mb-1.5">Relacionados:</p>
          <div className="flex flex-wrap gap-1.5">
            {termo.termos_relacionados.map((t) => (
              <button
                key={t}
                onClick={() => onRelacionado(t)}
                className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors border border-slate-600"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
