import { useState, useEffect } from 'react'
import { getSectionById, getProtocolsBySection, DRUGS, SCALES, PROCEDURES } from '../data'
import type { ViewScreen, Drug, Scale, Procedure, Protocol } from '../types'

interface Props {
  sectionId: string
  onNavigate: (screen: ViewScreen) => void
  onBack: () => void
}

function ProtocolListItem({ p, onClick }: { p: Protocol; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-gray-800 hover:bg-gray-750 active:bg-gray-700 rounded-xl p-4 flex items-start gap-3 border border-gray-700/50 transition-all"
    >
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm leading-snug">{p.title}</p>
        {p.subtitle && (
          <p className="text-gray-400 text-xs mt-0.5 leading-tight">{p.subtitle}</p>
        )}
        {p.meio && p.meio !== 'TODOS' && (
          <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-900/60 text-indigo-300 border border-indigo-700/40">
            {p.meio}
          </span>
        )}
      </div>
      <span className="text-gray-500 text-lg flex-shrink-0">›</span>
    </button>
  )
}

export default function SectionScreen({ sectionId, onNavigate, onBack }: Props) {
  const section = getSectionById(sectionId)

  if (sectionId === 'farmacologia') {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
        <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
          <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
            ‹ Voltar
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-base leading-tight">💊 Farmacologia</h1>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {DRUGS.map((drug: Drug) => (
            <button
              key={drug.id}
              onClick={() => onNavigate({ view: 'drug', drugId: drug.id })}
              className="w-full text-left bg-gray-800 rounded-xl p-4 flex items-start gap-3 border border-gray-700/50"
            >
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{drug.name}</p>
                <p className="text-green-400 text-xs mt-0.5">{drug.classe}</p>
                <p className="text-gray-400 text-xs mt-1 line-clamp-1">
                  {drug.indicacoes.join(', ')}
                </p>
              </div>
              <span className="text-gray-500 text-lg">›</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (sectionId === 'escalas') {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
        <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
          <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
            ‹ Voltar
          </button>
          <h1 className="text-white font-bold text-base">📊 Escalas & Scores</h1>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {SCALES.map((scale: Scale) => (
            <button
              key={scale.id}
              onClick={() => onNavigate({ view: 'scale', scaleId: scale.id })}
              className="w-full text-left bg-gray-800 rounded-xl p-4 flex items-start gap-3 border border-gray-700/50"
            >
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{scale.name}</p>
                <p className="text-teal-400 text-xs font-medium mt-0.5">{scale.abbreviation}</p>
                <p className="text-gray-400 text-xs mt-1 line-clamp-2">{scale.description}</p>
              </div>
              <span className="text-gray-500 text-lg">›</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (sectionId === 'procedimentos') {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
        <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
          <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
            ‹ Voltar
          </button>
          <h1 className="text-white font-bold text-base">🛠️ Procedimentos</h1>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {PROCEDURES.map((proc: Procedure) => (
            <button
              key={proc.id}
              onClick={() => onNavigate({ view: 'procedure', procedureId: proc.id })}
              className="w-full text-left bg-gray-800 rounded-xl p-4 flex items-start gap-3 border border-gray-700/50"
            >
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{proc.title}</p>
                <p className="text-amber-400 text-xs mt-0.5 line-clamp-1">
                  {proc.indicacoes.join(', ')}
                </p>
              </div>
              <span className="text-gray-500 text-lg">›</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (sectionId === 'glossario') {
    return <GlossarySection onBack={onBack} />
  }

  const protocols = getProtocolsBySection(sectionId)

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
        <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
          ‹ Voltar
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-white font-bold text-base leading-tight">
            {section?.icon} {section?.title}
          </h1>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {protocols.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">Nenhum protocolo encontrado.</p>
        ) : (
          protocols.map((p) => (
            <ProtocolListItem
              key={p.id}
              p={p}
              onClick={() => onNavigate({ view: 'protocol', sectionId: p.sectionId, protocolId: p.id })}
            />
          ))
        )}
      </div>
    </div>
  )
}

function GlossarySection({ onBack }: { onBack: () => void }) {
  const [q, setQ] = useState('')
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    import('../data/glossario.json').then((m) => {
      const d = m.default as any
      setData(Array.isArray(d) ? d : d.termos ?? [])
    })
  }, [])

  const filtered = q
    ? data.filter(
        (t) =>
          t.termo?.toLowerCase().includes(q.toLowerCase()) ||
          t.abreviatura?.toLowerCase().includes(q.toLowerCase()) ||
          t.definicao?.toLowerCase().includes(q.toLowerCase())
      )
    : data

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-950">
      <div className="px-4 pt-4 pb-3 border-b border-gray-800 flex items-center gap-3">
        <button onClick={onBack} className="text-blue-400 text-sm font-medium min-w-[44px] min-h-[44px] flex items-center">
          ‹ Voltar
        </button>
        <h1 className="text-white font-bold text-base">📖 Glossário</h1>
      </div>
      <div className="px-4 pt-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Pesquisar termo ou abreviatura..."
          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-500"
        />
        <p className="text-gray-500 text-xs mt-1.5">{filtered.length} termos</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 mt-2 space-y-2">
        {filtered.slice(0, 80).map((t: any) => (
          <div key={t.id} className="bg-gray-800 rounded-xl p-3 border border-gray-700/50">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{t.termo}</p>
                {t.abreviatura && (
                  <span className="text-blue-400 text-xs font-mono font-medium">{t.abreviatura}</span>
                )}
              </div>
              <span className="text-gray-600 text-xs bg-gray-700 rounded px-1.5 py-0.5 flex-shrink-0">
                {t.categoria}
              </span>
            </div>
            <p className="text-gray-300 text-xs mt-1.5 leading-relaxed">{t.definicao}</p>
            {t.detalhes && (
              <p className="text-gray-400 text-xs mt-1 leading-relaxed">{t.detalhes}</p>
            )}
          </div>
        ))}
        {filtered.length > 80 && (
          <p className="text-gray-500 text-xs text-center py-2">
            +{filtered.length - 80} termos — refine a pesquisa
          </p>
        )}
      </div>
    </div>
  )
}

