import type { ClinicalShortcut } from '../types'

export const SHORTCUTS: ClinicalShortcut[] = [
  { id: 'pcr', label: 'PCR', emoji: '❤️‍🔥', description: 'Paragem cardiorrespiratória', sectionId: 'sbv', protocolId: 'rcp-adulto' },
  { id: 'avc', label: 'AVC', emoji: '🧠', description: 'Acidente vascular cerebral', sectionId: 'neurologico', protocolId: 'avc' },
  { id: 'inconsciente', label: 'Inconsciente', emoji: '😶', description: 'Vítima inconsciente / coma', sectionId: 'avaliacao-vitima', protocolId: 'abcde' },
  { id: 'dor-toracica', label: 'Dor Torácica', emoji: '🫀', description: 'SCA / dor precordial', sectionId: 'cardiovascular', protocolId: 'sca' },
  { id: 'trauma-major', label: 'Trauma Major', emoji: '🩹', description: 'Trauma cinético / MARCH', sectionId: 'trauma', protocolId: 'march' },
  { id: 'convulsoes', label: 'Convulsões', emoji: '⚡', description: 'Crise convulsiva / status', sectionId: 'neurologico', protocolId: 'convulsoes' },
  { id: 'anafilaxia', label: 'Anafilaxia', emoji: '🚨', description: 'Reação alérgica grave', sectionId: 'metabolico', protocolId: 'anafilaxia' },
  { id: 'dispneia', label: 'Dispneia', emoji: '🫁', description: 'Dificuldade respiratória', sectionId: 'respiratorio', protocolId: 'dispneia' },
  { id: 'hipoglicemia', label: 'Hipoglicemia', emoji: '🍬', description: 'Glicemia baixa / coma diabético', sectionId: 'metabolico', protocolId: 'hipoglicemia' },
  { id: 'parto', label: 'Parto', emoji: '👶', description: 'Parto de emergência', sectionId: 'pediatrico-obstetrico', protocolId: 'parto-emergencia' },
  { id: 'crianca', label: 'Criança', emoji: '🧒', description: 'Emergência pediátrica', sectionId: 'pediatrico-obstetrico', protocolId: 'pcr-pediatrica' },
  { id: 'intoxicacao', label: 'Intoxicação', emoji: '☠️', description: 'Intoxicação / overdose', sectionId: 'metabolico', protocolId: 'intoxicacao' },
]
