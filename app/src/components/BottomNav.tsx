import type { NavScreen } from '../types'

interface Props {
  active: NavScreen
  onNavigate: (screen: NavScreen) => void
}

const tabs: { id: NavScreen; icon: string; label: string }[] = [
  { id: 'home', icon: '🏠', label: 'Início' },
  { id: 'search', icon: '🔍', label: 'Pesquisa' },
  { id: 'manual', icon: '📋', label: 'Manual' },
  { id: 'favorites', icon: '⭐', label: 'Favoritos' },
]

export default function BottomNav({ active, onNavigate }: Props) {
  return (
    <nav className="flex-shrink-0 bg-gray-900 border-t border-gray-700 safe-area-bottom">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center py-2 min-h-[60px] transition-colors ${
              active === tab.id
                ? 'text-blue-400'
                : 'text-gray-500 active:text-gray-300'
            }`}
            aria-label={tab.label}
          >
            <span className="text-xl leading-none">{tab.icon}</span>
            <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
