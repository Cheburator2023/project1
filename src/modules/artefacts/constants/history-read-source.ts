const HISTORY_READ_SOURCES = ['sum', 'mrm', 'merge', 'partial_sync'] as const

type HistoryReadSource = (typeof HISTORY_READ_SOURCES)[number]

const isHistoryReadSource = (value: string): value is HistoryReadSource =>
  (HISTORY_READ_SOURCES as readonly string[]).includes(value)

const SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL: Record<string, number> = {
  ds_stream: 7
}

export {
  HISTORY_READ_SOURCES,
  HistoryReadSource,
  isHistoryReadSource,
  SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL
}
