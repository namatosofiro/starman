// Shared types for the INEM pocket manual app

export type MeioAtivacao = 'SBV' | 'SIV' | 'VMER' | 'TODOS'

export interface Section {
  id: string
  title: string
  icon: string
  description: string
  color: string
  bgColor: string
  order: number
}

export interface ProtocolStep {
  step: number
  text: string
  important?: boolean
  warning?: boolean
}

export interface Protocol {
  id: string
  sectionId: string
  title: string
  subtitle?: string
  meio?: MeioAtivacao
  tags?: string[]
  steps: ProtocolStep[]
  notes?: string[]
  alertas?: string[]
}

export interface ScaleComponent {
  id: string
  label: string
  options: { label: string; value: number; description?: string }[]
}

export interface ScaleInterpretation {
  min: number
  max: number
  label: string
  severity: 'green' | 'yellow' | 'orange' | 'red' | 'blue'
  description: string
}

export interface Scale {
  id: string
  name: string
  abbreviation: string
  description: string
  components: ScaleComponent[]
  interpretations: ScaleInterpretation[]
  notes?: string[]
}

export interface Drug {
  id: string
  name: string
  classe: string
  indicacoes: string[]
  doseAdulto: string
  dosePediatrica?: string
  contraindicacoes: string[]
  notas?: string[]
  viaAdmin: string
}

export interface Procedure {
  id: string
  title: string
  indicacoes: string[]
  material?: string[]
  steps: ProtocolStep[]
  contraindicacoes?: string[]
  notas?: string[]
}

export interface GlossaryTerm {
  id: number
  termo: string
  abreviatura: string | null
  categoria: string
  definicao: string
  detalhes?: string
  termos_relacionados: string[]
}

export interface ClinicalShortcut {
  id: string
  label: string
  emoji: string
  description: string
  sectionId: string
  protocolId?: string
}

// Legacy type for glossary — nivel field kept optional, ignored in UI
export interface Termo {
  id: number
  termo: string
  abreviatura: string | null
  categoria: string
  nivel?: string[]
  definicao: string
  detalhes?: string
  termos_relacionados: string[]
}

export interface GlossarioData {
  meta: {
    versao: string
    data: string
    lingua: string
    publico: string[]
    categorias: string[]
    total_termos?: number
  }
  termos: Termo[]
}

export type MessageRole = 'user' | 'bot'

export interface Message {
  id: string
  role: MessageRole
  text?: string
  resultados?: Termo[]
  tipo?: 'boas_vindas' | 'resultados' | 'sem_resultados' | 'categorias' | 'texto'
}

// Navigation
export type NavScreen =
  | 'home'
  | 'search'
  | 'manual'
  | 'favorites'

export type ViewScreen =
  | { view: 'home' }
  | { view: 'search'; query?: string }
  | { view: 'manual' }
  | { view: 'section'; sectionId: string }
  | { view: 'protocol'; sectionId: string; protocolId: string }
  | { view: 'scale'; scaleId: string }
  | { view: 'drug'; drugId: string }
  | { view: 'favorites' }
  | { view: 'glossary-term'; termId: number }
  | { view: 'procedure'; procedureId: string }
