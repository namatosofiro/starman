export interface Termo {
  id: number
  termo: string
  abreviatura: string | null
  categoria: string
  nivel: 'Bombeiro'[]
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
