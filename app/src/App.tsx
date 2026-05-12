import { useState, useCallback } from 'react'
import type { ViewScreen, NavScreen } from './types'

import BottomNav from './components/BottomNav'
import HomeScreen from './components/HomeScreen'
import ManualScreen from './components/ManualScreen'
import SearchScreen from './components/SearchScreen'
import FavoritesScreen from './components/FavoritesScreen'
import SectionScreen from './components/SectionScreen'
import ProtocolView from './components/ProtocolView'
import ScaleCalculator from './components/ScaleCalculator'
import DrugView from './components/DrugView'
import ProcedureView from './components/ProcedureView'

const navScreens: NavScreen[] = ['home', 'search', 'manual', 'favorites']

export default function App() {
  const [screen, setScreen] = useState<ViewScreen>({ view: 'home' })
  const [history, setHistory] = useState<ViewScreen[]>([])

  const navigate = useCallback((next: ViewScreen) => {
    setHistory((prev) => [...prev, screen])
    setScreen(next)
  }, [screen])

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev
      const last = prev[prev.length - 1]
      setScreen(last)
      return prev.slice(0, -1)
    })
  }, [])

  const navigateToNav = useCallback((nav: NavScreen) => {
    setHistory([])
    // Map NavScreen to ViewScreen — all NavScreens are valid ViewScreen views
    const viewMap: Record<NavScreen, ViewScreen> = {
      home: { view: 'home' },
      search: { view: 'search' },
      manual: { view: 'manual' },
      favorites: { view: 'favorites' },
    }
    setScreen(viewMap[nav])
  }, [])

  const activeNav: NavScreen =
    navScreens.includes(screen.view as NavScreen)
      ? (screen.view as NavScreen)
      : history.length > 0
      ? (history[0].view as NavScreen) ?? 'home'
      : 'home'

  const renderScreen = () => {
    switch (screen.view) {
      case 'home':
        return <HomeScreen onNavigate={navigate} />
      case 'search':
        return <SearchScreen onNavigate={navigate} />
      case 'manual':
        return <ManualScreen onNavigate={navigate} />
      case 'favorites':
        return <FavoritesScreen onNavigate={navigate} />
      case 'section':
        return (
          <SectionScreen
            sectionId={screen.sectionId}
            onNavigate={navigate}
            onBack={goBack}
          />
        )
      case 'protocol':
        return (
          <ProtocolView
            protocolId={screen.protocolId}
            onBack={goBack}
            onNavigate={navigate}
          />
        )
      case 'scale':
        return <ScaleCalculator scaleId={screen.scaleId} onBack={goBack} />
      case 'drug':
        return <DrugView drugId={screen.drugId} onBack={goBack} />
      case 'procedure':
        return <ProcedureView procedureId={screen.procedureId} onBack={goBack} />
      default:
        return <HomeScreen onNavigate={navigate} />
    }
  }

  return (
    <div className="h-dvh flex flex-col bg-gray-950 text-white overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderScreen()}
      </div>
      <BottomNav active={activeNav} onNavigate={navigateToNav} />
    </div>
  )
}
