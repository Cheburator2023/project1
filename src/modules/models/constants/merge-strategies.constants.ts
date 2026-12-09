/**
 * Constants for database merge strategies when combining SUM and SUM-RM data
 * This is specific to the models module and how it handles artefact merging
 */

export const MERGE_STRATEGIES = {
  /** Current default: SUM-RM values take priority over SUM values */
  MRM_PRIORITY: 'mrm_priority',

  /** New strategy: Use the value with the most recent effective_from timestamp */
  TIMESTAMP_PRIORITY: 'timestamp_priority',

  /** Future strategy: SUM values take priority over SUM-RM values */
  SUM_PRIORITY: 'sum_priority',

  /**
   * The shown value follows the system the model comes from.
   * A SUM model keeps the SUM value. A SURM-only model keeps the SURM value.
   */
  MODEL_ORIGIN: 'model_origin'
} as const

/**
 * Artefacts that use timestamp-based priority (newest effective_from wins)
 * Only artefacts in this list will use timestamp priority, all others use MRM priority
 *
 * This is specific to the models module and how it merges artefact data
 */
export const TIMESTAMP_PRIORITY_ARTEFACTS = [
  'rfd',
  'developing_model_reason',
  'output_table',
  'allocation_assessment_class',
  'allocation_assessment_parameters',
  'target',
  'data_source_description'
] as const

export type TimestampPriorityArtefact =
  (typeof TIMESTAMP_PRIORITY_ARTEFACTS)[number]

export const SUM_PRIORITY_FIELDS = ['model_name'] as const

/**
 * Artefacts whose registry value follows the model origin.
 * A paired SUM card always contributes its own value, including an empty one.
 * A model that exists only in SURM never enters this rule and keeps its SURM value.
 */
export const MODEL_ORIGIN_ARTEFACTS = ['developing_report'] as const

export type ModelOriginArtefact = (typeof MODEL_ORIGIN_ARTEFACTS)[number]

/** Fields stored next to the artefact value. They follow the same side. */
export const MODEL_ORIGIN_COMPANION_FIELDS: Record<
  ModelOriginArtefact,
  readonly string[]
> = {
  developing_report: ['developing_report_file_name']
}
