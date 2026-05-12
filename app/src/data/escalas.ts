import type { Scale } from '../types'

export const SCALES: Scale[] = [
  {
    id: 'gcs',
    name: 'Escala de Coma de Glasgow',
    abbreviation: 'GCS',
    description: 'Avaliação do nível de consciência — adulto e criança > 5 anos',
    components: [
      {
        id: 'ocular', label: 'Abertura Ocular',
        options: [
          { label: 'Espontânea', value: 4 },
          { label: 'À voz', value: 3 },
          { label: 'À dor', value: 2 },
          { label: 'Sem resposta', value: 1 },
        ],
      },
      {
        id: 'verbal', label: 'Resposta Verbal',
        options: [
          { label: 'Orientada', value: 5 },
          { label: 'Confusa', value: 4 },
          { label: 'Palavras inapropriadas', value: 3 },
          { label: 'Sons incompreensíveis', value: 2 },
          { label: 'Sem resposta', value: 1 },
        ],
      },
      {
        id: 'motor', label: 'Resposta Motora',
        options: [
          { label: 'Obedece a ordens', value: 6 },
          { label: 'Localiza a dor', value: 5 },
          { label: 'Retirada à dor', value: 4 },
          { label: 'Flexão anormal (decorticação)', value: 3 },
          { label: 'Extensão anormal (descerebração)', value: 2 },
          { label: 'Sem resposta', value: 1 },
        ],
      },
    ],
    interpretations: [
      { min: 13, max: 15, label: 'Ligeiro', severity: 'green', description: 'Traumatismo ligeiro / normal' },
      { min: 9, max: 12, label: 'Moderado', severity: 'yellow', description: 'Monitorização estreita' },
      { min: 3, max: 8, label: 'Grave', severity: 'red', description: 'Risco via aérea — considerar IOT' },
    ],
    notes: ['GCS ≤ 8: via aérea comprometida → IOT', 'Pupilas: sempre avaliar em conjunto com GCS'],
  },
  {
    id: 'fast',
    name: 'Escala FAST / FAST+',
    abbreviation: 'FAST',
    description: 'Triagem pré-hospitalar de AVC',
    components: [
      {
        id: 'face', label: 'F — Face',
        options: [
          { label: 'Normal', value: 0 },
          { label: 'Assimetria facial / desvio comissura', value: 1 },
        ],
      },
      {
        id: 'arms', label: 'A — Arms (Braços)',
        options: [
          { label: 'Normal — mantém ambos levantados', value: 0 },
          { label: 'Queda de um braço', value: 1 },
        ],
      },
      {
        id: 'speech', label: 'S — Speech (Fala)',
        options: [
          { label: 'Normal', value: 0 },
          { label: 'Alterada (afasia, disartria, confusão)', value: 1 },
        ],
      },
      {
        id: 'time', label: 'T — Time (Tempo)',
        options: [
          { label: 'Sem referência temporal (sintomas crónicos)', value: 0 },
          { label: 'Início agudo identificado', value: 1 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 0, label: 'Baixa suspeita AVC', severity: 'green', description: 'Nenhum critério presente' },
      { min: 1, max: 2, label: 'Suspeita AVC', severity: 'yellow', description: 'Avaliar + FAST+' },
      { min: 3, max: 4, label: 'Alta suspeita AVC', severity: 'red', description: 'Ativar Via Verde AVC imediatamente' },
    ],
    notes: ['FAST+: adicionar E (Eyes — visão), B (Balance — desequilíbrio)', 'Registar hora início sintomas / hora última boa'],
  },
  {
    id: 'apgar',
    name: 'Score de APGAR',
    abbreviation: 'APGAR',
    description: 'Avaliação do recém-nascido ao 1.º e 5.º minuto',
    components: [
      {
        id: 'appearance', label: 'A — Aparência (Cor)',
        options: [
          { label: 'Cianose total', value: 0 },
          { label: 'Cianose acral (extremidades)', value: 1 },
          { label: 'Rosado / corado', value: 2 },
        ],
      },
      {
        id: 'pulse', label: 'P — Pulso (FC)',
        options: [
          { label: 'Ausente', value: 0 },
          { label: '< 100/min', value: 1 },
          { label: '≥ 100/min', value: 2 },
        ],
      },
      {
        id: 'grimace', label: 'G — Grimace (Reflexos)',
        options: [
          { label: 'Sem resposta', value: 0 },
          { label: 'Careta / ligeira resposta', value: 1 },
          { label: 'Choro / espirro', value: 2 },
        ],
      },
      {
        id: 'activity', label: 'A — Activity (Tónus)',
        options: [
          { label: 'Hipotonia total (flácido)', value: 0 },
          { label: 'Alguma flexão', value: 1 },
          { label: 'Movimentos ativos', value: 2 },
        ],
      },
      {
        id: 'respiration', label: 'R — Respiração',
        options: [
          { label: 'Ausente', value: 0 },
          { label: 'Irregular / fraco', value: 1 },
          { label: 'Choro forte / regular', value: 2 },
        ],
      },
    ],
    interpretations: [
      { min: 7, max: 10, label: 'Normal', severity: 'green', description: 'Cuidados de rotina' },
      { min: 4, max: 6, label: 'Depressão moderada', severity: 'yellow', description: 'Estimulação + O₂' },
      { min: 0, max: 3, label: 'Depressão grave', severity: 'red', description: 'Reanimação neonatal imediata' },
    ],
    notes: ['Avaliar ao 1.º e 5.º minuto (e 10.º se < 7 aos 5 min)', 'FC RN avaliada por auscultação ou cordão'],
  },
  {
    id: 'vas',
    name: 'Escala Visual Analógica da Dor',
    abbreviation: 'VAS / EVA',
    description: 'Intensidade da dor autoreportada',
    components: [
      {
        id: 'pain', label: 'Intensidade da Dor',
        options: [
          { label: '0 — Sem dor', value: 0 },
          { label: '1–3 — Dor ligeira', value: 2 },
          { label: '4–6 — Dor moderada', value: 5 },
          { label: '7–9 — Dor intensa', value: 8 },
          { label: '10 — Dor máxima insuportável', value: 10 },
        ],
      },
    ],
    interpretations: [
      { min: 0, max: 0, label: 'Sem dor', severity: 'green', description: 'Sem tratamento analgésico necessário' },
      { min: 1, max: 3, label: 'Dor ligeira', severity: 'green', description: 'Analgesia não opióide (paracetamol, AINEs)' },
      { min: 4, max: 6, label: 'Dor moderada', severity: 'yellow', description: 'Analgesia stepup — considerar opióide fraco' },
      { min: 7, max: 10, label: 'Dor grave', severity: 'red', description: 'Opióide forte — morfina titulada IV' },
    ],
  },
  {
    id: 'retts',
    name: 'RETTS — Sistema Triagem',
    abbreviation: 'RETTS',
    description: 'Rapid Emergency Triage and Treatment System',
    components: [
      {
        id: 'category', label: 'Categoria de Triagem',
        options: [
          { label: 'Vermelho — Imediato', value: 5, description: 'Risco imediato de vida' },
          { label: 'Laranja — Muito urgente', value: 4, description: 'Tratamento em 15 min' },
          { label: 'Amarelo — Urgente', value: 3, description: 'Tratamento em 60 min' },
          { label: 'Verde — Pouco urgente', value: 2, description: 'Tratamento em 120 min' },
          { label: 'Azul — Não urgente', value: 1, description: 'Tratamento em 240 min' },
        ],
      },
    ],
    interpretations: [
      { min: 5, max: 5, label: 'VERMELHO — Imediato', severity: 'red', description: 'Ameaça de vida imediata' },
      { min: 4, max: 4, label: 'LARANJA — Muito Urgente', severity: 'orange', description: '< 15 minutos' },
      { min: 3, max: 3, label: 'AMARELO — Urgente', severity: 'yellow', description: '< 60 minutos' },
      { min: 2, max: 2, label: 'VERDE — Pouco Urgente', severity: 'green', description: '< 120 minutos' },
      { min: 1, max: 1, label: 'AZUL — Não Urgente', severity: 'blue', description: '< 240 minutos' },
    ],
  },
]
