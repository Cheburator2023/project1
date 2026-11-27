/**
 * Constants for artefact ID mappings
 * Maps artefact technical labels to their database IDs.
 * Split per source to avoid accidental cross-source ID usage.
 */

// For SUM database
export const SUM_ARTEFACT_ID_MAPPINGS = {
  // Timestamp priority artefacts
  rfd: 803,
  developing_model_reason: 69,
  output_table: 914,
  allocation_assessment_class: 915,
  allocation_assessment_parameters: 916,
  // target: id=60 (tech_label в SUM — target_variable). ВАЖНО: это НЕ id=277
  // (tech_label в SUM у него буквально 'target', совпадает с MRMS по имени,
  // но это другой, неиспользуемый артефакт — 0 записей вообще). Перепутали
  // один раз из-за совпадения названия, как и с data_source_description.
  target: 60,
  // data_source_description: в SUM это другой артефакт по tech_label —
  // datamart_desc ("Описание источника для разработки"), id=809. Не 103
  // (тот — "Основные источники данных", artefact_type=file_object_storage,
  // с ним был бы конфликт типов; 809 — text, совпадает с MRMS).
  data_source_description: 809
} as const

// For SUM-RM database
export const MRM_ARTEFACT_ID_MAPPINGS = {
  // Timestamp priority artefacts
  rfd: 2073,
  developing_model_reason: 2104,
  output_table: 2660,
  allocation_assessment_class: 2661,
  allocation_assessment_parameters: 2662,
  target: 2043,
  data_source_description: 2042
} as const

// Backward compatibility: keep a combined mapping if any legacy code still imports it
export const ARTEFACT_ID_MAPPINGS = {
  rfd: MRM_ARTEFACT_ID_MAPPINGS.rfd,
  developing_model_reason: MRM_ARTEFACT_ID_MAPPINGS.developing_model_reason,
  output_table: MRM_ARTEFACT_ID_MAPPINGS.output_table,
  allocation_assessment_class:
    MRM_ARTEFACT_ID_MAPPINGS.allocation_assessment_class,
  allocation_assessment_parameters:
    MRM_ARTEFACT_ID_MAPPINGS.allocation_assessment_parameters,
  target: MRM_ARTEFACT_ID_MAPPINGS.target,
  data_source_description: MRM_ARTEFACT_ID_MAPPINGS.data_source_description
} as const

/**
 * Reverse mapping from artefact ID to technical label
 */
export const ARTEFACT_ID_TO_LABEL_MAPPINGS: Record<number, string> = {
  803: 'rfd',
  2073: 'rfd',
  69: 'developing_model_reason',
  2104: 'developing_model_reason',
  914: 'output_table',
  2660: 'output_table',
  915: 'allocation_assessment_class',
  2661: 'allocation_assessment_class',
  916: 'allocation_assessment_parameters',
  2662: 'allocation_assessment_parameters',
  60: 'target',
  2043: 'target',
  809: 'data_source_description',
  2042: 'data_source_description'
} as const
