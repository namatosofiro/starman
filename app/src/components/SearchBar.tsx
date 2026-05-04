import { useState, type KeyboardEvent } from 'react'

interface Props {
  onSearch: (query: string) => void
  disabled?: boolean
}

export default function SearchBar({ onSearch, disabled }: Props) {
  const [value, setValue] = useState('')

  const submit = () => {
    const q = value.trim()
    if (!q) return
    onSearch(q)
    setValue('')
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
  }

  return (
    <div className="flex gap-2 p-3 bg-slate-900 border-t border-slate-800">
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKey}
        placeholder="Pesquisar termo ou abreviatura…"
        disabled={disabled}
        autoComplete="off"
        autoCorrect="off"
        className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors"
      />
      <button
        onClick={submit}
        disabled={disabled || !value.trim()}
        className="bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white rounded-xl px-4 py-3 transition-colors font-medium text-sm"
      >
        ↵
      </button>
    </div>
  )
}
