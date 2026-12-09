import { Injectable } from '@nestjs/common'
import { Model } from '../interfaces'
import {
  TIMESTAMP_PRIORITY_ARTEFACTS,
  SUM_PRIORITY_FIELDS,
  SUM_ARTEFACT_ID_MAPPINGS,
  MRM_ARTEFACT_ID_MAPPINGS
} from '../constants'

@Injectable()
export class ModelMergeService {
  /**
   * Applies merge rules between SUM and SUM‑RM models.
   *
   * Default: MRM priority
   * Special case: timestamp-priority for configured artefacts (e.g., rfd)
   *
   * Expects pre-fetched maps (sumMap, mrmMap) produced by ModelMergePrefetchService
   * to keep this phase pure and fast (no DB calls, O(1) lookups).
   */
  constructor() {}

  async mergeModels(
    sumModels: Model[],
    mrmModels: Model[],
    filterDate: string | null,
    options?: {
      sumMap?: Record<
        string,
        { artefact_string_value: string | null; effective_from: string | null }
      >
      mrmMap?: Record<
        string,
        { artefact_string_value: string | null; effective_from: string | null }
      >
    }
  ): Promise<Model[]> {
    const combined = await Promise.all(
      mrmModels.map(async (mrmModel) => {
        const sumMatch = sumModels.find(
          (sumModel) =>
            sumModel['system_model_id'] === mrmModel['system_model_id']
        )
        if (sumMatch) {
          if (sumMatch.is_recalibration_state_only) {
            return {
              ...mrmModel,
              model_stage: sumMatch.model_stage,
              model_status: sumMatch.model_status,
              model_stage_history: sumMatch.model_stage_history,
              model_status_history: sumMatch.model_status_history
            }
          }
          return await this.mergePair(sumMatch, mrmModel, filterDate, options)
        }
        return mrmModel
      })
    )

    const uniqueSum = sumModels.filter(
      (sumModel) =>
        !sumModel.is_recalibration_state_only &&
        !mrmModels.some(
          (mrmModel) =>
            mrmModel['system_model_id'] === sumModel['system_model_id']
        )
    )

    return [...combined, ...uniqueSum].map((model) => {
      const { is_recalibration_state_only, ...card } = model
      return card
    })
  }

  /**
   * Merges a single SUM/SUM‑RM pair using timestamp-priority for selected artefacts.
   * sumMap/mrmMap lookups: key = `${model_id}:${artefact_id}` → latest snapshot
   */
  private async mergePair(
    sumModel: Model,
    mrmModel: Model,
    filterDate: string | null,
    options?: {
      sumMap?: Record<
        string,
        { artefact_string_value: string | null; effective_from: string | null }
      >
      mrmMap?: Record<
        string,
        { artefact_string_value: string | null; effective_from: string | null }
      >
    }
  ): Promise<Model> {
    const merged: Model = { ...mrmModel }

    const hasMrmReport = Boolean(String(mrmModel.developing_report ?? '').trim())
    if (!hasMrmReport && (sumModel.developing_report || sumModel.developing_report_file_name)) {
      merged.developing_report = sumModel.developing_report
      merged.developing_report_file_name = sumModel.developing_report_file_name
    }

    // Preserve SUM attributes when MRM doesn't have them or for specific fields.
    // The report file name belongs to the same side as the report value.
    for (const key in sumModel) {
      if (
        key === 'developing_report_file_name' &&
        hasMrmReport
      ) {
        continue
      }

      if (
        mrmModel[key] === null ||
        mrmModel[key] === undefined ||
        key === 'model_source' ||
        this.preferSumField(key, sumModel[key])
      ) {
        merged[key] = sumModel[key]
      }
    }

    if (TIMESTAMP_PRIORITY_ARTEFACTS.length > 0) {
      const sumMap = options?.sumMap || {}
      const mrmMap = options?.mrmMap || {}

      for (const artefactLabel of TIMESTAMP_PRIORITY_ARTEFACTS) {
        const sumId = SUM_ARTEFACT_ID_MAPPINGS[artefactLabel]
        const mrmId = MRM_ARTEFACT_ID_MAPPINGS[artefactLabel]

        const sumKey = `${sumModel.system_model_id}:${sumId}`
        const mrmKey = `${mrmModel.system_model_id}:${mrmId}`

        const sumArtefact = sumMap[sumKey]
        const mrmArtefact = mrmMap[mrmKey]

        if (sumArtefact && mrmArtefact) {
          const mergedValue = this.mergeWithTimestampPriority(
            sumArtefact.artefact_string_value,
            mrmArtefact.artefact_string_value,
            sumArtefact.effective_from || undefined,
            mrmArtefact.effective_from || undefined
          )
          const finalTimestamp = this.getTimestampPriority(
            sumArtefact.effective_from || undefined,
            mrmArtefact.effective_from || undefined
          )

          merged[artefactLabel] = mergedValue
          if (finalTimestamp) {
            merged[`${artefactLabel}_effective_from`] = finalTimestamp
          }
        } else if (sumArtefact && !mrmArtefact) {
          merged[artefactLabel] = sumArtefact.artefact_string_value
          if (sumArtefact.effective_from) {
            merged[`${artefactLabel}_effective_from`] =
              sumArtefact.effective_from
          }
        }
      }
    }

    return merged
  }

  private preferSumField(key: string, sumValue: unknown): boolean {
    return (
      (SUM_PRIORITY_FIELDS as readonly string[]).includes(key) &&
      typeof sumValue === 'string' &&
      sumValue.trim() !== ''
    )
  }

  private mergeWithTimestampPriority(
    sumValue: any,
    mrmValue: any,
    sumTimestamp?: string,
    mrmTimestamp?: string
  ): any {
    if (sumValue === null || sumValue === undefined) return mrmValue
    if (mrmValue === null || mrmValue === undefined) return sumValue
    if (sumTimestamp && mrmTimestamp) {
      return new Date(sumTimestamp) > new Date(mrmTimestamp)
        ? sumValue
        : mrmValue
    }
    return mrmValue
  }

  private getTimestampPriority(
    sumTimestamp?: string,
    mrmTimestamp?: string
  ): string | null {
    if (!sumTimestamp && !mrmTimestamp) return null
    if (!sumTimestamp) return mrmTimestamp || null
    if (!mrmTimestamp) return sumTimestamp || null
    return new Date(sumTimestamp) > new Date(mrmTimestamp)
      ? sumTimestamp
      : mrmTimestamp
  }
}
