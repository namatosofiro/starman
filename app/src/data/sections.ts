import type { Section } from '../types'

export const SECTIONS: Section[] = [
  { id: 'avaliacao-vitima', title: 'Avaliação da Vítima', icon: '🔍', description: 'ABCDE, xABCDE, triagem START, sinais vitais', color: 'text-blue-400', bgColor: 'bg-blue-950', order: 1 },
  { id: 'sbv', title: 'Suporte Básico de Vida', icon: '❤️', description: 'RCP adulto/pediátrico, DAE, Heimlich — guidelines 2025', color: 'text-red-400', bgColor: 'bg-red-950', order: 2 },
  { id: 'trauma', title: 'Trauma', icon: '🩹', description: 'MARCH, TCE, torácico, abdominal, queimaduras, fraturas', color: 'text-orange-400', bgColor: 'bg-orange-950', order: 3 },
  { id: 'cardiovascular', title: 'Cardiovascular', icon: '🫀', description: 'SCA, PCR, arritmias, choque, edema pulmonar', color: 'text-rose-400', bgColor: 'bg-rose-950', order: 4 },
  { id: 'neurologico', title: 'Neurológico', icon: '🧠', description: 'AVC, convulsões, alteração consciência, síncope', color: 'text-purple-400', bgColor: 'bg-purple-950', order: 5 },
  { id: 'respiratorio', title: 'Respiratório', icon: '🫁', description: 'Dispneia, asma, DPOC, pneumotórax, obstrução', color: 'text-cyan-400', bgColor: 'bg-cyan-950', order: 6 },
  { id: 'metabolico', title: 'Metabólico', icon: '⚗️', description: 'Hipoglicemia, intoxicações, anafilaxia, sépsis', color: 'text-yellow-400', bgColor: 'bg-yellow-950', order: 7 },
  { id: 'pediatrico-obstetrico', title: 'Pediátrico / Obstétrico', icon: '👶', description: 'Parto emergência, RN, pediatria, febre', color: 'text-pink-400', bgColor: 'bg-pink-950', order: 8 },
  { id: 'farmacologia', title: 'Farmacologia', icon: '💊', description: 'Doses, indicações e contraindicações — 20+ fármacos', color: 'text-green-400', bgColor: 'bg-green-950', order: 9 },
  { id: 'protocolos-teph', title: 'Protocolos TEPH', icon: '📋', description: '22 protocolos de atuação TEPH 2025 em vigor', color: 'text-indigo-400', bgColor: 'bg-indigo-950', order: 10 },
  { id: 'escalas', title: 'Escalas & Scores', icon: '📊', description: 'GCS, FAST, Manchester, RETTS, NIHSS, Apgar', color: 'text-teal-400', bgColor: 'bg-teal-950', order: 11 },
  { id: 'procedimentos', title: 'Procedimentos', icon: '🛠️', description: 'VVP, IOT, IO, descompressão, imobilização', color: 'text-amber-400', bgColor: 'bg-amber-950', order: 12 },
  { id: 'comunicacoes', title: 'Comunicações', icon: '📡', description: 'SBAR, METHANE, CODU, via verde, rádio', color: 'text-sky-400', bgColor: 'bg-sky-950', order: 13 },
  { id: 'glossario', title: 'Glossário', icon: '📖', description: '220 termos técnicos TEPH — pesquisa rápida', color: 'text-slate-400', bgColor: 'bg-slate-800', order: 14 },
]

export const getSectionById = (id: string): Section | undefined =>
  SECTIONS.find((s) => s.id === id)
