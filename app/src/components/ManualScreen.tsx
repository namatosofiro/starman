import { SECTIONS } from '../data'
import type { ViewScreen } from '../types'

interface Props {
  onNavigate: (screen: ViewScreen) => void
}

export default function ManualScreen({ onNavigate }: Props) {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-950">
      <div className="px-4 pt-5 pb-2">
        <h1 className="text-white font-bold text-lg">Manual de Bolso</h1>
        <p className="text-gray-400 text-xs mt-0.5">Protocolos INEM / TEPH 2025</p>
      </div>
      <div className="px-4 pb-6 grid grid-cols-2 gap-2 mt-2">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => onNavigate({ view: 'section', sectionId: section.id })}
            className={`${section.bgColor} border border-white/5 rounded-xl p-3 flex flex-col gap-2 text-left active:scale-95 transition-all min-h-[88px]`}
          >
            <span className="text-2xl">{section.icon}</span>
            <div>
              <p className={`${section.color} text-xs font-bold leading-tight`}>
                {section.title}
              </p>
              <p className="text-gray-400 text-[10px] leading-tight mt-0.5 line-clamp-2">
                {section.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
