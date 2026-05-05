import { useState, useRef, useEffect, useCallback } from 'react'
import type { Message } from './types'
import { useGlossario } from './hooks/useGlossario'
import ChatMessage from './components/ChatMessage'
import SearchBar from './components/SearchBar'
import QuickActions from './components/QuickActions'
import StarOfLife from './components/StarOfLife'

function makeId() {
  return Math.random().toString(36).slice(2)
}

export default function App() {
  const { pesquisar, total } = useGlossario()
  const [messages, setMessages] = useState<Message[]>([
    { id: makeId(), role: 'bot', tipo: 'boas_vindas' },
  ])
  const [showActions, setShowActions] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSearch = useCallback(
    (query: string) => {
      const userMsg: Message = { id: makeId(), role: 'user', text: query }
      const resultados = pesquisar(query)
      const botMsg: Message =
        resultados.length > 0
          ? { id: makeId(), role: 'bot', tipo: 'resultados', text: query, resultados }
          : { id: makeId(), role: 'bot', tipo: 'sem_resultados', text: query }

      setMessages((prev) => [...prev, userMsg, botMsg])
      setShowActions(false)
    },
    [pesquisar]
  )

  return (
    <div className="flex flex-col h-full bg-slate-950 max-w-2xl mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <StarOfLife size={30} />
          <div>
            <h1 className="text-white font-semibold text-sm leading-none">Starman</h1>
            <p className="text-slate-500 text-xs">{total} termos · Bombeiros</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-3 space-y-1 chat-scroll">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} onRelacionado={handleSearch} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick actions */}
      {showActions && <QuickActions onAction={handleSearch} />}

      {/* Search bar */}
      <SearchBar onSearch={handleSearch} />
    </div>
  )
}
