const HISTORY_READ_SOURCES = ['sum', 'mrm', 'merge', 'partial_sync'] as const

type HistoryReadSource = (typeof HISTORY_READ_SOURCES)[number]

const isHistoryReadSource = (value: string): value is HistoryReadSource =>
  (HISTORY_READ_SOURCES as readonly string[]).includes(value)

const SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL: Record<string, number> = {
  ds_stream: 7,
  ds_department: 7
}

// Окно, в которое укладывается двойная запись одного и того же редактирования
// в СУМ и МРМС (при полной синхронизации значение пишется в обе базы за один
// запрос). Записи из разных источников с одинаковым значением и разницей
// effective_from в пределах этого окна считаются одной и той же правкой.
const DUAL_WRITE_SYNC_WINDOW_MS = 5000

export {
  HISTORY_READ_SOURCES,
  HistoryReadSource,
  isHistoryReadSource,
  SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL,
  DUAL_WRITE_SYNC_WINDOW_MS
}
