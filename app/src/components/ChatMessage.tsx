import type { Message, Termo } from '../types'
import TermCard from './TermCard'
import StarOfLife from './StarOfLife'

interface Props {
  message: Message
  onRelacionado: (t: string) => void
}

export default function ChatMessage({ message, onRelacionado }: Props) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end px-4 py-1">
        <div className="bg-red-600 text-white text-sm px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%]">
          {message.text}
        </div>
      </div>
    )
  }

  if (message.tipo === 'boas_vindas') {
    return (
      <div className="px-4 py-2">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm p-4 space-y-2">
          <div className="flex items-center gap-2.5">
            <StarOfLife size={32} />
            <span className="text-white font-semibold text-lg">Starman</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Glossário de emergência pré-hospitalar para <strong className="text-white">Bombeiros</strong>.
          </p>
          <p className="text-slate-400 text-xs">
            Pesquisa por termo, abreviatura ou categoria. Ex: <span className="text-red-400 font-mono">RCP</span>, <span className="text-red-400 font-mono">PCR</span>, <span className="text-red-400 font-mono">anafilaxia</span>, <span className="text-red-400 font-mono">STEMI</span>
          </p>
        </div>
      </div>
    )
  }

  if (message.tipo === 'sem_resultados') {
    return (
      <div className="px-4 py-1">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm px-4 py-3">
          <p className="text-slate-400 text-sm">
            Sem resultados para <span className="text-white font-mono">"{message.text}"</span>.
            Tenta outro termo ou abreviatura.
          </p>
        </div>
      </div>
    )
  }

  if (message.tipo === 'resultados' && message.resultados) {
    return (
      <div className="px-4 py-1 space-y-2">
        <p className="text-slate-500 text-xs">
          {message.resultados.length} resultado{message.resultados.length !== 1 ? 's' : ''} para{' '}
          <span className="text-slate-400 font-mono">"{message.text}"</span>
        </p>
        {message.resultados.map((t: Termo) => (
          <TermCard key={t.id} termo={t} onRelacionado={onRelacionado} />
        ))}
      </div>
    )
  }

  return (
    <div className="px-4 py-1">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm px-4 py-3">
        <p className="text-slate-300 text-sm">{message.text}</p>
      </div>
    </div>
  )
}
