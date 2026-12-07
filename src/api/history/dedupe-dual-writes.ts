export interface DedupableHistoryRow {
  artefact_string_value: string
  effective_from: string
  change_source: 'sum' | 'mrm'
}

/**
 * Схлопывает пары записей, появившиеся из-за двойной записи одного и того же
 * редактирования в СУМ и МРМС (полная синхронизация пишет значение в обе базы
 * за один запрос). Парой считаются записи с разных источников, с одинаковым
 * значением и разницей effective_from не больше windowMs. Повторные правки
 * пользователя, разнесённые по времени, а также реальные конфликтующие
 * изменения с разными значениями (СУМ и МРМС) — не трогает.
 */
export const dedupeDualWrites = <T extends DedupableHistoryRow>(
  rows: T[],
  windowMs: number
): T[] => {
  const sorted = [...rows].sort(
    (a, b) =>
      new Date(a.effective_from).getTime() -
      new Date(b.effective_from).getTime()
  )

  const consumed = new Set<number>()
  const result: T[] = []

  for (let i = 0; i < sorted.length; i++) {
    if (consumed.has(i)) {
      continue
    }

    const current = sorted[i]
    let pairIndex = -1

    for (let j = i + 1; j < sorted.length; j++) {
      if (consumed.has(j)) {
        continue
      }

      const candidate = sorted[j]
      const timeDiff =
        new Date(candidate.effective_from).getTime() -
        new Date(current.effective_from).getTime()

      if (timeDiff > windowMs) {
        break
      }

      if (
        candidate.artefact_string_value === current.artefact_string_value &&
        candidate.change_source !== current.change_source
      ) {
        pairIndex = j
        break
      }
    }

    if (pairIndex !== -1) {
      consumed.add(pairIndex)
      result.push(current.change_source === 'sum' ? current : sorted[pairIndex])
    } else {
      result.push(current)
    }
  }

  return result
}
