const HISTORY_READ_SOURCES = ['sum', 'mrm', 'merge', 'partial_sync'] as const

type HistoryReadSource = (typeof HISTORY_READ_SOURCES)[number]

const isHistoryReadSource = (value: string): value is HistoryReadSource =>
  (HISTORY_READ_SOURCES as readonly string[]).includes(value)

const SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL: Record<string, number> = {
  ds_stream: 7,
  ds_department: 7,
  // target: в SUM с tech_label 'target' лежит id=277 — другой, неиспользуемый
  // артефакт (0 записей). Реальное поле — id=60 (tech_label target_variable).
  target: 60,
  // data_source_description: в SUM с этим tech_label лежит id=103
  // ("Основные источники данных", file_object_storage) — не то поле.
  // Реальное соответствие, по указанию аналитика — id=809 (datamart_desc).
  data_source_description: 809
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
