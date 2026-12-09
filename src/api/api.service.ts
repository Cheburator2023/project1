import { Request } from 'express'
import { REQUEST } from '@nestjs/core'
import { Inject, Injectable, Scope } from '@nestjs/common'
import { SumDatabaseService } from 'src/system/sum-database/database.service'
import { MrmDatabaseService } from 'src/system/mrm-database/database.service'
import { ModelsCacheService } from 'src/modules/models/models-cache.service'

import { sql as getSumRmModelHistorySql } from './sql/models/sum-rm/history'
import { sql as getSumModelHistorySql } from './sql/models/sum/history'

import { sql as getTemplateSql } from './sql/templates/getTemplate'
import { sql as getTemplateByLowerNameSql } from './sql/templates/getTemplateByLowerName'
import { sql as getTemplatesSql } from './sql/templates/getTemplates'
import { sql as addTemplateSql } from './sql/templates/addTemplate'
import { sql as deleteTemplateSql } from './sql/templates/deleteTemplate'
import { sql as updateTemplateSql } from './sql/templates/updateTemplate'

import {
  ModelArtefactHistoryDto,
  ModelSource,
  TemplateCreateDto,
  TemplateUpdateDto
} from './dto/index.dto'

import { sortOrder } from './constants'
import { ModelsService } from '../modules/models/models.service'
import { Model } from 'src/modules/models/interfaces'
import { ArtefactHistorySourceService } from 'src/modules/artefacts/services'
import {
  SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL,
  DUAL_WRITE_SYNC_WINDOW_MS
} from 'src/modules/artefacts/constants/history-read-source'
import { dedupeDualWrites } from './history/dedupe-dual-writes'

interface LegacyTemplateValue {
  [key: string]: string[]
}

interface FilterModel {
  [key: string]: {
    filterType: string
    type?: string
    values?: string[]
    dateFrom?: string
    dateTo?: string
  }
}

interface NewTemplateValue {
  filterModel: FilterModel
  sortState: any[]
  legacy_values: LegacyTemplateValue
  columnState?: Array<{
    colId: string
    hide?: boolean
  }>
  selectedIds: string[]
}

type HistoryChangeSource = 'sum' | 'mrm'

interface RawHistoryRow {
  artefact_id: number | string
  artefact_label?: string
  artefact_value_id?: number | null
  artefact_string_value: string
  artefact_original_value?: string | null
  effective_from: string
  creator?: string | null
  change_source: HistoryChangeSource
}

@Injectable({ scope: Scope.REQUEST })
export class ApiService {
  constructor(
    @Inject(REQUEST) private readonly request: Request,
    private readonly sumDatabaseService: SumDatabaseService,
    private readonly mrmDatabaseService: MrmDatabaseService,
    private readonly modelsCacheService: ModelsCacheService,
    private readonly modelsService: ModelsService,
    private readonly artefactHistorySourceService: ArtefactHistorySourceService
  ) {}

  async getModelHistory(query: ModelArtefactHistoryDto) {
    const { model_id, artefact_tech_label } = query
    const model_source = (query.model_source ||
      ModelSource.SUM_RM) as ModelSource

    const readSource = await this.artefactHistorySourceService.resolveReadSource(
      artefact_tech_label,
      model_source
    )

    if (!readSource) {
      return []
    }

    const sumHistoryParams = {
      model_id,
      artefact_tech_label,
      sum_artefact_id:
        SUM_HISTORY_ARTEFACT_ID_BY_TECH_LABEL[artefact_tech_label] ?? null,
      cutover_at: null as string | null
    }

    let result = []

    if (readSource === 'merge') {
      const [sumResult, mrmResult] = await Promise.all([
        this.sumDatabaseService.query(getSumModelHistorySql, sumHistoryParams),
        this.mrmDatabaseService.query(getSumRmModelHistorySql, {
          model_id,
          artefact_tech_label
        })
      ])
      result = dedupeDualWrites(
        [
          ...this.tagHistoryRows(sumResult, 'sum'),
          ...this.tagHistoryRows(mrmResult, 'mrm')
        ],
        DUAL_WRITE_SYNC_WINDOW_MS
      )
    } else if (readSource === 'sum') {
      result = this.tagHistoryRows(
        await this.sumDatabaseService.query(
          getSumModelHistorySql,
          sumHistoryParams
        ),
        'sum'
      )
    } else if (readSource === 'mrm') {
      result = this.tagHistoryRows(
        await this.mrmDatabaseService.query(getSumRmModelHistorySql, {
          model_id,
          artefact_tech_label
        }),
        'mrm'
      )
    } else if (readSource === 'partial_sync') {
      const cutoverAt =
        await this.artefactHistorySourceService.getPartialSyncCutoverAt(
          model_id,
          artefact_tech_label
        )

      if (!cutoverAt) {
        result = this.tagHistoryRows(
          await this.sumDatabaseService.query(
            getSumModelHistorySql,
            sumHistoryParams
          ),
          'sum'
        )
      } else {
        const [sumResult, mrmResult] = await Promise.all([
          this.sumDatabaseService.query(getSumModelHistorySql, {
            ...sumHistoryParams,
            cutover_at: cutoverAt
          }),
          this.mrmDatabaseService.query(getSumRmModelHistorySql, {
            model_id,
            artefact_tech_label
          })
        ])
        result = dedupeDualWrites(
          [
            ...this.tagHistoryRows(sumResult, 'sum'),
            ...this.tagHistoryRows(mrmResult, 'mrm')
          ],
          DUAL_WRITE_SYNC_WINDOW_MS
        )
      }
    }

    const sortedResult = [...result].sort(
      (a, b) =>
        new Date(b.effective_from).getTime() -
        new Date(a.effective_from).getTime()
    )

    return sortedResult.map((item) =>
      this.formatHistoryRow(item, artefact_tech_label)
    )
  }

  private tagHistoryRows(
    rows: Record<string, unknown>[],
    changeSource: HistoryChangeSource
  ): RawHistoryRow[] {
    return rows.map((row) => ({
      ...(row as Omit<RawHistoryRow, 'change_source'>),
      change_source: changeSource
    }))
  }

  private formatHistoryRow(item: RawHistoryRow, artefactTechLabel: string) {
    return {
      artefact_id: Number(item.artefact_id),
      artefact_label: item.artefact_label,
      artefact_value: this.historyValue(item, artefactTechLabel),
      change_source: item.change_source,
      effective_from: {
        timestamp: item.effective_from,
        timestamp_formatted: new Date(item.effective_from).toLocaleString('ru')
      },
      editor: {
        username: item.creator
      }
    }
  }

  private historyValue(item: RawHistoryRow, artefactTechLabel: string) {
    if (artefactTechLabel !== 'developing_report') {
      return item.artefact_string_value
    }

    const fileName = item.artefact_original_value?.trim()
    return fileName || item.artefact_string_value
  }

  async createTemplate(templateCreateDto: TemplateCreateDto, user) {
    const templateWithSameName = await this.mrmDatabaseService.query(
      getTemplateByLowerNameSql,
      { template_name: templateCreateDto.template_name }
    )

    if (templateWithSameName.length) {
      throw new Error('Template name already exists!')
    }

    const templateValue = {
      filterModel: templateCreateDto.filterModel || {},
      sortState: templateCreateDto.sortState || [],
      columnState: templateCreateDto.columnState || [],
      selectedIds: templateCreateDto.selectedIds || []
    }

    const result = await this.mrmDatabaseService.query(addTemplateSql, {
      user_id: user?.preferred_username,
      template_name: templateCreateDto.template_name,
      public: templateCreateDto.public,
      template_value: templateValue
    })

    const formattedResult = result.map((item) => {
      return {
        isOwner: item.user_id === user?.preferred_username,
        ...item
      }
    })

    return formattedResult
  }

  async updateTemplate(templateUpdateDto: TemplateUpdateDto, user) {
    const templates = await this.mrmDatabaseService.query(getTemplatesSql, [])
    const targetTemplate = templates.find(
      ({ template_id }) => template_id === templateUpdateDto.template_id
    )

    if (!targetTemplate) {
      throw new Error('Шаблон не найден')
    }

    if (targetTemplate.user_id !== user?.preferred_username) {
      throw new Error('У вас нет прав на редактирование шаблона')
    }

    if (
      templateUpdateDto.template_name &&
      templateUpdateDto.template_name.trim().toLowerCase() !==
        targetTemplate.template_name.trim().toLowerCase()
    ) {
      const templatesWithSameName = templates.find((template) => {
        return (
          template.template_id !== templateUpdateDto.template_id &&
          template.template_name.trim().toLowerCase() ===
            templateUpdateDto.template_name.trim().toLowerCase()
        )
      })

      if (templatesWithSameName) {
        throw new Error('Имя шаблона уже существует')
      }
    }

    try {
      const templateValue =
        templateUpdateDto.filterModel ||
        templateUpdateDto.sortState ||
        templateUpdateDto.columnState ||
        templateUpdateDto.selectedIds
          ? {
              filterModel: templateUpdateDto.filterModel,
              sortState: templateUpdateDto.sortState,
              columnState: templateUpdateDto.columnState,
              selectedIds: templateUpdateDto.selectedIds
            }
          : null

      const updatedTemplate = await this.mrmDatabaseService.query(
        updateTemplateSql,
        {
          template_name: templateUpdateDto.template_name || null,
          public: templateUpdateDto.public ?? null,
          template_value: templateValue,
          template_id: templateUpdateDto.template_id
        }
      )

      if (updatedTemplate.length) {
        return {
          isOwner: true,
          ...updatedTemplate[0]
        }
      }
    } catch (e) {
      throw new Error('Произошла ошибка')
    }
  }

  private isLegacyTemplateValue(value: any): value is LegacyTemplateValue {
    if (!value || typeof value !== 'object') return false
    return Object.values(value).every((v) => Array.isArray(v))
  }

  /**
   * Один снимок моделей на запрос шаблонов — иначе для каждой колонки с not-null
   * вызывался полный getModels() (десятки тяжёлых запросов и 504 на шлюзе).
   */
  private convertLegacyToNewFormat(
    legacyValue: LegacyTemplateValue,
    allModels: Model[]
  ): NewTemplateValue {
    const filterModel: FilterModel = {}

    for (const [key, values] of Object.entries(legacyValue)) {
      if (Array.isArray(values) && values.length > 0) {
        let processedValues = values.filter((v) => v !== 'empty')

        const hasNotNull = values.includes('not-null')

        if (hasNotNull) {
          // AG Grid API: маркер 'not-null' в легаси — это «все непустые»; в ответе должны
          // быть явные значения, а не строка 'not-null'.
          const explicit = processedValues.filter((v) => v !== 'not-null')
          const fromDataset = this.distinctNonEmptyColumnValues(key, allModels)
          processedValues = Array.from(
            new Set([...fromDataset, ...explicit.map(String)])
          )
        }

        if (key.includes('date')) {
          const sortedDates = [...new Set(processedValues.map(String))].sort()
          const dateFrom = sortedDates[0] ?? null
          const dateTo =
            sortedDates.length > 1
              ? sortedDates[sortedDates.length - 1]
              : sortedDates[0] ?? null
          filterModel[key] = {
            filterType: 'date',
            type:
              dateFrom && dateTo && dateFrom !== dateTo ? 'inRange' : 'equals',
            dateFrom,
            dateTo
          }
        } else {
          filterModel[key] = {
            filterType: 'set',
            values: processedValues
          }
        }
      }
    }

    return {
      filterModel,
      legacy_values: legacyValue,
      sortState: [],
      columnState: Object.keys(legacyValue).map((key) => ({
        colId: key,
        hide: false
      })),
      selectedIds: []
    }
  }

  /** Уникальные непустые значения колонки для set-фильтра AG Grid (после trim). */
  private distinctNonEmptyColumnValues(
    columnName: string,
    models: Model[]
  ): string[] {
    const seen = new Set<string>()
    const out: string[] = []

    for (const model of models) {
      const raw = model[columnName]
      if (raw === null || raw === undefined) {
        continue
      }
      const str = typeof raw === 'string' ? raw : String(raw)
      const trimmed = str.trim()
      if (trimmed === '') {
        continue
      }
      if (seen.has(trimmed)) {
        continue
      }
      seen.add(trimmed)
      out.push(trimmed)
    }

    return out
  }

  private modelsQueryOptionsForTemplates(mode?: string[]) {
    return mode?.length ? { mode } : { ignoreModeFilter: true as const }
  }

  async getTemplates(user: any, mode?: string[]) {
    const result = await this.mrmDatabaseService.query(getTemplatesSql, [])
    const allModels = await this.modelsService.getModels(
      this.modelsQueryOptionsForTemplates(mode)
    )

    const templatesWithProcessedValues = result
      .filter(({ user_id, public: is_public }) => {
        return user_id === user?.preferred_username || is_public
      })
      .map(
        ({
          user_id,
          public: is_public,
          template_value,
          ...template
        }) => {
          let processedTemplateValue = template_value

          if (this.isLegacyTemplateValue(template_value)) {
            processedTemplateValue = this.convertLegacyToNewFormat(
              template_value,
              allModels
            )
          }

          return {
            user_id,
            isOwner: user_id === user?.preferred_username,
            public: is_public,
            ...processedTemplateValue,
            ...template
          }
        }
      )

    const filteredTemplates = templatesWithProcessedValues
      .sort((a, b) => {
        const pinnedDiff = Number(b.is_pinned) - Number(a.is_pinned)
        if (pinnedDiff !== 0) return pinnedDiff

        if (a.is_pinned && b.is_pinned) {
          const idDiff = a.template_id - b.template_id
          if (idDiff !== 0) return idDiff
        }

        return Number(b.isOwner) - Number(a.isOwner)
      })
      .map(({ is_pinned, ...template }) => template)

    return filteredTemplates
  }

  async getTemplate(id: number, user: any, mode?: string[]) {
    const result = await this.mrmDatabaseService.query(getTemplateSql, {
      template_id: id
    })

    const filteredTemplate = result.find(
      ({ user_id, public: is_public }) =>
        user_id === user?.preferred_username || is_public
    )

    if (filteredTemplate) {
      let processedTemplateValue = filteredTemplate.template_value

      if (this.isLegacyTemplateValue(filteredTemplate.template_value)) {
        const allModels = await this.modelsService.getModels(
          this.modelsQueryOptionsForTemplates(mode)
        )
        processedTemplateValue = this.convertLegacyToNewFormat(
          filteredTemplate.template_value,
          allModels
        )
      }

      return [
        {
          isOwner: filteredTemplate.user_id === user?.preferred_username,
          ...filteredTemplate,
          template_value: processedTemplateValue
        }
      ]
    } else {
      return []
    }
  }

  async deleteTemplate(id) {
    return await this.mrmDatabaseService.query(deleteTemplateSql, {
      template_id: id
    })
  }

  async getAllModelsForGodMode(user) {
    return this.modelsCacheService.getCachedModels()
  }
}
