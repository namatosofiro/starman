export { SECTIONS, getSectionById } from './sections'
export { SHORTCUTS } from './shortcuts'
export { SBV_PROTOCOLS } from './sbv'
export { AVALIACAO_PROTOCOLS } from './avaliacao-vitima'
export { CARDIOVASCULAR_PROTOCOLS } from './cardiovascular'
export { NEUROLOGICO_PROTOCOLS } from './neurologico'
export { TRAUMA_PROTOCOLS } from './trauma'
export { RESPIRATORIO_PROTOCOLS } from './respiratorio'
export { METABOLICO_PROTOCOLS } from './metabolico'
export { PEDIATRICO_OBSTETRICO_PROTOCOLS } from './pediatrico-obstetrico'
export { DRUGS } from './farmacologia'
export { PROTOCOLOS_TEPH } from './protocolos-teph'
export { SCALES } from './escalas'
export { PROCEDURES } from './procedimentos'
export { COMUNICACOES_PROTOCOLS } from './comunicacoes'

import { SBV_PROTOCOLS } from './sbv'
import { AVALIACAO_PROTOCOLS } from './avaliacao-vitima'
import { CARDIOVASCULAR_PROTOCOLS } from './cardiovascular'
import { NEUROLOGICO_PROTOCOLS } from './neurologico'
import { TRAUMA_PROTOCOLS } from './trauma'
import { RESPIRATORIO_PROTOCOLS } from './respiratorio'
import { METABOLICO_PROTOCOLS } from './metabolico'
import { PEDIATRICO_OBSTETRICO_PROTOCOLS } from './pediatrico-obstetrico'
import { PROTOCOLOS_TEPH } from './protocolos-teph'
import { COMUNICACOES_PROTOCOLS } from './comunicacoes'
import type { Protocol } from '../types'

export const ALL_PROTOCOLS: Protocol[] = [
  ...SBV_PROTOCOLS,
  ...AVALIACAO_PROTOCOLS,
  ...CARDIOVASCULAR_PROTOCOLS,
  ...NEUROLOGICO_PROTOCOLS,
  ...TRAUMA_PROTOCOLS,
  ...RESPIRATORIO_PROTOCOLS,
  ...METABOLICO_PROTOCOLS,
  ...PEDIATRICO_OBSTETRICO_PROTOCOLS,
  ...PROTOCOLOS_TEPH,
  ...COMUNICACOES_PROTOCOLS,
]

export const getProtocolsBySection = (sectionId: string): Protocol[] =>
  ALL_PROTOCOLS.filter((p) => p.sectionId === sectionId)

export const getProtocolById = (id: string): Protocol | undefined =>
  ALL_PROTOCOLS.find((p) => p.id === id)
