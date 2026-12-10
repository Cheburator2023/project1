import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Inject,
  forwardRef
} from '@nestjs/common'
import {
  ModelDisplayModeService,
  ModelVisibilityService,
  MrmModelService,
  SumModelService
} from './services'
import { AllocationService } from 'src/modules/allocation/allocation.service'
import { UsageService } from 'src/modules/usage/usage.service'
import { ArtefactService } from 'src/modules/artefacts/artefact.services'
import { SumDatabaseService } from 'src/system/sum-database/database.service'
import { MrmDatabaseService } from 'src/system/mrm-database/database.service'
import { ModelsCacheService } from './models-cache.service'

import { getModels as getSumModels } from './sql/sum'
import {
  getArtefacts as getSumRmArtefacts,
  getModel as getSumRmModel,
  getModels as getSumRmModels,
  getModelsByTypeAndParentId as getSumRmModelsByTypeAndParentId,
  updateModelAllocation as updateSumRmModelAllocation
} from './sql/sum-rm'

import {
  MODEL_SOURCES,
  MODEL_STATUS,
  MODEL_DISPLAY_MODES,
  applyArtefactTypeOverrides
} from 'src/system/common/constants'
import {
  BUSINESS_CUSTOMER_DEPARTMENT_MAPPING,
  DEPARTMENT_TO_STREAM_MAPPING,
  DEPARTMENTS,
  STREAMS,
  parseBusinessCustomerDepartments,
  pseudoArtefacts
} from './constants'
import {
  Artefact,
  ArtefactValue,
  GroupedResults,
  Model,
  ModelRelationsResponse,
  ModelType
} from './interfaces'
import { CompareModelsDto, ModelsDto, ModelWithRelationsDto } from './dto'
import { ArtefactFormatting, ArtefactFormattingType } from './rules'

import {
  formatDateTime,
  isValidDate,
  parseDate,
  canEditQuarter,
  generateModelAlias
} from 'src/system/common/utils'
import { ModelCreateDto } from 'src/api/dto/index.dto'
import { randomUUID } from 'crypto'
import { sql as parentSumRmModel } from 'src/api/sql/models/sum-rm/parent'
import { sql as createModel } from 'src/api/sql/models/sum-rm/create'
import { sql as newArtefacts } from 'src/api/sql/artefacts/new'
import { getModelEdits, validateActiveModel } from './rules/model-editing'
import { ModelEntity } from './entities'

interface ArtefactUpdateDto {
  artefact_tech_label: string
  artefact_string_value: string
  artefact_value_id: string | null
}

interface ModelsUpdateDto {
  model_id: string
  model_source?: MODEL_SOURCES
  artefacts: ArtefactUpdateDto[]
}

@Injectable()
export class ModelsService {
  constructor(
    private readonly sumModelService: SumModelService,
    private readonly mrmModelService: MrmModelService,
    private readonly artefactService: ArtefactService,
    private readonly allocationService: AllocationService,
    private readonly usageService: UsageService,
    private readonly modelDisplayModeService: ModelDisplayModeService,
    private readonly modelVisibilityService: ModelVisibilityService,
    private readonly sumDatabaseService: SumDatabaseService,
    private readonly mrmDatabaseService: MrmDatabaseService,
    @Inject(forwardRef(() => ModelsCacheService))
    private readonly modelsCacheService: ModelsCacheService
  ) {}

  async getModels(
    dto?: ModelsDto & { ignoreModeFilter?: boolean },
    groups?: string[]
  ): Promise<Model[]> {
    const {
      date = null,
      model_id = null,
      mode = null,
      ignoreModeFilter = false
    } = dto || {}

    // 1. Получение и объединение моделей из СУМ и МРМ
    const rawResults = await this.fetchAndMergeModels(date, model_id)

    // 2. Форматируем копии моделей
    const resultsWithFormatting = await this.formatResults(
      rawResults.map((model) => ({ ...model }))
    )

    const catalogModels = this.modelVisibilityService.filterCatalogModels(
      resultsWithFormatting
    )

    // 3. Фильтрация по режиму эксплуатации (если не отключена)
    const filteredByMode = ignoreModeFilter
      ? catalogModels
      : this.modelDisplayModeService.filterModels(catalogModels, mode)

    // 4. Фильтрация по группам пользователя
    const filteredByGroups = groups?.length
      ? this.filterModelsByUserGroups(filteredByMode, groups)
      : filteredByMode

    return filteredByGroups
  }

  /**
   * Те же merge + форматирование + фильтры, что у {@link getModels}, но только для
   * указанных `system_model_id` (версии из `models_new.model_id`).
   */
  async getRegistryCardsBySystemModelIds(
    systemModelIds: readonly string[],
    dto?: ModelsDto & { ignoreModeFilter?: boolean },
    groups?: string[]
  ): Promise<Map<string, Model>> {
    if (systemModelIds.length === 0) return new Map()

    const idSet = new Set(systemModelIds.map((id) => String(id)))
    const { date = null, mode = null, ignoreModeFilter = false } = dto || {}

    const rawResults = await this.fetchAndMergeModels(date, null)
    const resultsWithFormatting = await this.formatResults(
      rawResults.map((model) => ({ ...model }))
    )

    /** Главная с пустым mode даёт []; для subset по уже отфильтрованным id это неверно. */
    const skipModeFilter =
      ignoreModeFilter ||
      mode == null ||
      (Array.isArray(mode) && mode.length === 0)

    const filteredByMode = skipModeFilter
      ? resultsWithFormatting
      : this.modelDisplayModeService.filterModels(resultsWithFormatting, mode)

    const filteredByGroups = groups?.length
      ? this.filterModelsByUserGroups(filteredByMode, groups)
      : filteredByMode

    const subset = filteredByGroups.filter((m) =>
      idSet.has(String(m.system_model_id))
    )
    return new Map(subset.map((m) => [String(m.system_model_id), m]))
  }

  async getModelsByDates(
    { firstDate, secondDate }: CompareModelsDto,
    groups?: []
  ): Promise<{ data: { cards: GroupedResults } }> {
    const firstDateResults = await this.fetchAndMergeModels(firstDate, null)
    const secondDateResults = await this.fetchAndMergeModels(secondDate, null)

    const filteredFirstDateResults = groups
      ? this.filterModelsByUserGroups(firstDateResults, groups)
      : firstDateResults
    const filteredSecondDateResults = groups
      ? this.filterModelsByUserGroups(secondDateResults, groups)
      : secondDateResults

    const formattedFirstDateResults = await this.formatResults(
      filteredFirstDateResults
    )
    const formattedSecondDateResults = await this.formatResults(
      filteredSecondDateResults
    )

    const firstDateCatalogModels =
      this.modelVisibilityService.filterCatalogModels(
        formattedFirstDateResults
      )
    const secondDateCatalogModels =
      this.modelVisibilityService.filterCatalogModels(
        formattedSecondDateResults
      )

    const groupedResults = this.groupResultsByModelIdAndSource(
      firstDateCatalogModels,
      secondDateCatalogModels
    )

    return {
      data: {
        cards: groupedResults
      }
    }
  }

  async getModelWithRelations({
    model_id
  }: ModelWithRelationsDto): Promise<ModelRelationsResponse> {
    const mrmModel = await this.mrmDatabaseService.query(getSumRmModel, {
      model_id
    })

    const modelTypes: ModelType[] = await this.mrmDatabaseService.query(
      'SELECT * FROM model_types',
      {}
    )

    const modelTypeDict = this.createModelTypeDictionary(modelTypes)

    const modules = await this.mrmDatabaseService.query(
      getSumRmModelsByTypeAndParentId,
      {
        type_id: modelTypeDict.module,
        parent_model_id: model_id
      }
    )

    const calibrations = await this.mrmDatabaseService.query(
      getSumRmModelsByTypeAndParentId,
      {
        type_id: modelTypeDict.calibration,
        parent_model_id: model_id
      }
    )

    return {
      data: {
        card: {
          ...mrmModel.pop(),
          modules: [...modules],
          calibrations: [...calibrations]
        }
      }
    }
  }

  async modelCreate(artefacts: ModelCreateDto[], user) {
    const model_id = randomUUID()
    const edits = getModelEdits(artefacts, user.groups)
    let model_version = '1'
    let addParentArtefactsQueryParams

    const parent_model_id_artefact = artefacts.find(
      (artefact) => artefact.artefact_tech_label === 'parent_model_id'
    )
    const parent_model_id = parent_model_id_artefact
      ? parent_model_id_artefact.artefact_string_value
      : undefined
    const modelNameValidation = artefacts.find(
      (artefact) => artefact.artefact_tech_label === 'model_name_validation'
    )?.artefact_string_value

    if (!modelNameValidation) {
      throw new BadRequestException('Bad Request', 'model_name is required')
    }

    // Название ДАДМ задаётся отдельно от обязательного внутреннего названия.
    const model_name = artefacts.find(
      (artefact) => artefact.artefact_tech_label === 'model_name'
    )?.artefact_string_value ?? null

    if (parent_model_id) {
      // ищем родительскую модель
      const parentModels = await this.mrmDatabaseService.query(
        parentSumRmModel,
        { parent_model_id }
      )

      const numericVersions = parentModels
        .map(({ parent_model_version }) => Number(parent_model_version))
        .filter(Number.isSafeInteger)
      model_version = String(numericVersions.reduce((max, version) => Math.max(max, version), 0) + 1)

      const parentArtefacts = await this.mrmDatabaseService.query(
        `SELECT * FROM artefact_realizations_new
         WHERE model_id = :parent_model_id
           AND artefact_id NOT IN (SELECT artefact_id FROM artefacts WHERE artefact_tech_label = 'model_version')
           AND effective_to = timestamp '9999-12-31 23:59:59'`,
        { parent_model_id }
      )

      addParentArtefactsQueryParams = parentArtefacts.map(
        ({ artefact_id, artefact_string_value, artefact_value_id }) => ({
          artefact_id,
          artefact_string_value,
          artefact_value_id,
          model_id,
          creator: user.username
        })
      )
    }

    if (typeof edits.model_version === 'string') model_version = edits.model_version
    const [parent] = parent_model_id ? await this.fetchAndMergeModels(null, parent_model_id) : []
    validateActiveModel({ ...parent, ...edits })

    const createModelQueryParams = {
      model_id,
      model_name,
      model_version,
      create_date: new Date(),
      update_date: new Date(),
      model_creator: user.username
    }
    const [newModel]: ModelEntity[] = await this.mrmDatabaseService.query(
      createModel,
      createModelQueryParams
    )

    if (addParentArtefactsQueryParams) {
      await this.mrmDatabaseService.queryAll(
        newArtefacts,
        addParentArtefactsQueryParams
      )
    }

    const artefactsForUpdate = [
      {
        artefact_tech_label: 'system_model_id',
        artefact_string_value: model_id,
        artefact_value_id: null
      },
      ...artefacts.filter(
        (artefact) => artefact.artefact_tech_label !== 'model_name'
      )
    ].map((artefact) => ({ ...artefact, model_id, creator: user.username }))

    const { ModelDefaultsService } = await import(
      './services/model-defaults.service'
    )
    const defaultsService = new ModelDefaultsService()
    const defaults = await defaultsService.applyDefaultsOnCreate(
      model_id,
      artefacts
    )
    artefactsForUpdate.push(
      ...(defaults as unknown as typeof artefactsForUpdate)
    )

    await this.executeDatabaseUpdates({ artefactsForUpdate }, MODEL_SOURCES.MRM)

    return this.getModels({ model_id, ignoreModeFilter: true })
  }

  async surrogateModelCreate(model_id: string): Promise<ModelEntity | null> {
    const modelSum: ModelEntity | null =
      await this.sumModelService.getModelById(model_id)

    if (!modelSum) {
      return null
    }

    const [newModel] = await this.mrmDatabaseService.query(
      `
      INSERT INTO models_new (
        root_model_id,
        model_id,
        model_name,
        model_version,
        create_date,
        update_date,
        model_creator
      ) 
      VALUES (
        :root_model_id,
        :model_id,
        :model_name,
        :model_version,
        :create_date,
        :update_date,
        :model_creator
      )
      RETURNING *;
      `,
      {
        root_model_id: modelSum.root_model_id,
        model_id: modelSum.model_id,
        model_name: modelSum.model_name,
        model_version: modelSum.model_version,
        create_date: modelSum.create_date,
        update_date: modelSum.update_date,
        model_creator: modelSum.model_creator
      }
    )

    return newModel
  }

  // Фильтрация моделей в зависимости от групп пользователя
  public filterModelsByUserGroups(
    models: Model[],
    userGroups: string[]
  ): Model[] {
    const formattedGroups = userGroups.map((group) => group.trim())

    // Если пользователь входит в группу /business_customer
    if (
      formattedGroups.some((group) =>
        group.startsWith('/departament_business_customer')
      )
    ) {
      // Собираем все департаменты пользователя в один массив
      const userDepartments = formattedGroups
        .flatMap((group) => {
          const key = group.split('/').pop() || ''
          return BUSINESS_CUSTOMER_DEPARTMENT_MAPPING[key] || []
        })
        .filter(Boolean)

      return models.filter((model) =>
        parseBusinessCustomerDepartments(
          model.business_customer_departament || ''
        ).some((dep) => userDepartments.includes(dep))
      )
    }

    if (this.isDsUserGroup(formattedGroups)) {
      const userDepartments =
          this.extractDsDepartmentsFromGroups(formattedGroups)

      const userStreams = userDepartments.flatMap(
          (department) => DEPARTMENT_TO_STREAM_MAPPING[department] || []
      )

      return models.filter((model) => {
        const modelStream = model.ds_stream

        return (
            userStreams.includes(modelStream) ||
            userDepartments.includes(modelStream)
        )
      })
    }

    if (formattedGroups.some((group) => group.includes('mipm_stream'))) {
      return this.filterModelsByMipmStream(models, formattedGroups)
    }

    return models
  }

  private filterModelsByMipmStream(
      models: Model[],
      formattedGroups: string[]
  ): Model[] {
    // PRJ-COMMON-26: суффикс AD-группы -> допустимые значения «Стрим-исполнитель»
    // (артефакт 2074). В БД встречаются КАК метки стримов, ТАК И названия
    // департаментов (Keycloak-маппер добавляет в groups и название департамента,
    // и /departament/<название>), поэтому фильтруем по обоим вариантам
    // + нормализуем сравнение (trim, lowercase).
    const MIPM_STREAM_SUFFIX_MAP: Record<
        string,
        { streams: string[]; department: string }
        > = {
      kmbkcb: {
        streams: [STREAMS.KIB_SMB],
        department: DEPARTMENTS.KIB_SMB
      },
      rb: { streams: [STREAMS.RB], department: DEPARTMENTS.RB },
      rnd: {
        streams: [STREAMS.PARTNERSHIPS_IT_RND],
        department: DEPARTMENTS.ML_ALGORITHMS
      },
      finmdl: {
        streams: [STREAMS.PROCESS_FINANCIAL],
        department: DEPARTMENTS.PROCESS_FINANCIAL
      },
      ai: {
        streams: ['AI-модели партнерств'],
        department: 'AI-модели партнерств'
      },
      ptitpc: {
        streams: [STREAMS.PARTNERSHIPS_IT_IT],
        department: DEPARTMENTS.PARTNERSHIPS_IT
      }
    }
    const MIPM_STREAM_SUFFIX_RE = /(?:^|_)(kmbkcb|rb|rnd|finmdl|ai|ptitpc)$/i
    const normalizeStream = (s: string): string => {
      return (s || '').trim().toLowerCase()
    }

    const allowedStreams = new Set<string>()

    for (const group of formattedGroups) {
      const leaf = group.split('/').pop()?.trim() || ''
      if (!leaf) continue

      // 1) Суффикс AD-группы (префикс стенда не учитывается)
      const suffixMatch = leaf.match(MIPM_STREAM_SUFFIX_RE)
      if (suffixMatch) {
        const entry = MIPM_STREAM_SUFFIX_MAP[suffixMatch[1].toLowerCase()]
        if (entry) {
          entry.streams.forEach((stream) =>
              allowedStreams.add(normalizeStream(stream))
          )
          if (entry.department) {
            allowedStreams.add(normalizeStream(entry.department))
          }
        }
      }

      // 2) Департаментные группы → DEPARTMENT_TO_STREAM_MAPPING
      //    (Keycloak-маппер добавляет название департамента и /departament/<...>)
      const mapped = DEPARTMENT_TO_STREAM_MAPPING[leaf] || []
      if (mapped.length > 0) {
        allowedStreams.add(normalizeStream(leaf))
        mapped.forEach((stream) => allowedStreams.add(normalizeStream(stream)))
      }
    }

    return models.filter((model) =>
        allowedStreams.has(normalizeStream(model.ds_stream))
    )
  }

  private isDsUserGroup(groups: string[]): boolean {
    return groups.some(
        (group) =>
            group === 'ds' ||
            group === '/ds' ||
            group === 'ds_lead' ||
            group === '/ds/ds_lead' ||
            group.endsWith('/ds_lead')
    )
  }

  private extractDsDepartmentsFromGroups(groups: string[]): string[] {
    const mappingKeys = Object.keys(DEPARTMENT_TO_STREAM_MAPPING)

    const fromPaths = groups
        .filter(
            (group) =>
                group.startsWith('/departament') &&
                !group.startsWith('/departament_business_customer')
        )
        .map((group) => group.split('/').pop() || '')
        .filter(Boolean)

    const fromFlat = groups.filter((group) => mappingKeys.includes(group))

    return [...new Set([...fromPaths, ...fromFlat])]
  }

  /**
   * Ограничивает видимость моделей по «Стрим-исполнитель» (model.ds_stream).
   * Стримы пользователя определяются из департаментных групп (/departament/…)
   * через DEPARTMENT_TO_STREAM_MAPPING.
   */
  private filterModelsByUserStreams(
      models: Model[],
      formattedGroups: string[]
  ): Model[] {
    // Извлекаем последние сегменты департаментных групп
    const userDepartments = formattedGroups
        .filter((group) => group.startsWith('/departament'))
        .map((group) => group.split('/').pop() || '')

    const userStreams = userDepartments.flatMap((department) => {
      return DEPARTMENT_TO_STREAM_MAPPING[department] || []
    })

    return models.filter((model) => {
      const modelStream = model.ds_stream

      return (
          userStreams.includes(modelStream) ||
          userDepartments.includes(modelStream)
      )
    })
  }

  private isBasicInfoArtefact(label) {
    return [
      'model_id',
      'model_version',
      'model_alias',
      'model_status',
      'update_date',
      'create_date'
    ].includes(label)
  }

  private isNameArtefact(label) {
    return label === 'model_name'
  }

  private isAllocationUsageArtefact(label) {
    return [
      'allocation_kib_usage',
      'allocation_smb_usage',
      'allocation_rb_usage',
      'allocation_kc_usage',
      'allocation_other_usage'
    ].includes(label)
  }

  private isAllocationCommentArtefact(label) {
    return [
      'allocation_kib_comment',
      'allocation_smb_comment',
      'allocation_rb_comment',
      'allocation_kc_comment',
      'allocation_other_comment'
    ].includes(label)
  }

  private isUsageArtefact(label) {
    return [
      'usage_confirm_date_q1',
      'usage_confirm_date_q2',
      'usage_confirm_date_q3',
      'usage_confirm_date_q4',
      'usage_confirm_flag_q1',
      'usage_confirm_flag_q2',
      'usage_confirm_flag_q3',
      'usage_confirm_flag_q4'
    ].includes(label)
  }

  async modelsUpdate(modelsArtefacts, user) {
    const startTime = Date.now()

    try {
      const creator = user.name

      let modelSource = MODEL_SOURCES.MRM
      const modelIds: Set<string> = new Set()
      const updatesBySource = {
        [MODEL_SOURCES.SUM]: {
          namesForUpdate: [],
          descriptionsForUpdate: [],
          artefactsForUpdate: [],
          modelsAllocationForUpdate: [],
          modelsUsageForUpdate: []
        },
        [MODEL_SOURCES.MRM]: {
          namesForUpdate: [],
          descriptionsForUpdate: [],
          artefactsForUpdate: [],
          modelsAllocationForUpdate: [],
          modelsUsageForUpdate: []
        }
      }
      const versionsForUpdate: Array<{ model_id: string; model_version: string }> = []
      const formattedModelsArtefacts = this.mergeArtefacts(modelsArtefacts)

      for (const modelItem of formattedModelsArtefacts) {
        const { model_id, artefacts, model_source } = modelItem
        modelIds.add(model_id)
        modelSource = model_source
        const updates = updatesBySource[model_source]

        const edits = getModelEdits(artefacts, user.groups)
        if ('model_version' in edits || 'developing_report' in edits || edits.active_model === '1') {
          const [current] = await this.fetchAndMergeModels(null, model_id)
          if (!current) throw new BadRequestException('Модель не найдена')
          if (typeof edits.model_version === 'string') {
            const sumModel = await this.sumModelService.getModelById(model_id)
            if (
              model_source !== MODEL_SOURCES.MRM ||
              current.model_source !== MODEL_SOURCES.MRM ||
              (sumModel && sumModel.model_desc !== 'mrms_recalibration_state')
            ) {
              throw new ForbiddenException('Версия модели из СУМ доступна только для чтения')
            }
            if (current.model_version !== edits.model_version) {
              versionsForUpdate.push({ model_id, model_version: edits.model_version })
            }
          }
          validateActiveModel({ ...current, ...edits })
        }

        const isOriginalSumModel = model_source === MODEL_SOURCES.SUM

        if (isOriginalSumModel) {
          const newModel: ModelEntity | null =
            await this.ensureSurrogateModelExists(model_id)

          if (newModel) {
            // Always ensure model_alias is updated for SUM models, regardless of current source
            updatesBySource[MODEL_SOURCES.MRM].artefactsForUpdate.push({
              model_id,
              artefact_tech_label: 'model_alias',
              artefact_string_value: generateModelAlias(
                newModel.root_model_id,
                newModel.model_version
              ),
              artefact_value_id: null,
              creator
            })
          }
        }

        for (const artefactItem of artefacts) {
          const { artefact_tech_label, artefact_string_value } = artefactItem

          if (this.isBasicInfoArtefact(artefact_tech_label)) {
            continue
          }

          if (this.isNameArtefact(artefact_tech_label)) {
            updates.namesForUpdate.push({
              model_id,
              model_name: artefact_string_value,
              creator
            })
            if (isOriginalSumModel) {
              updatesBySource[MODEL_SOURCES.MRM].namesForUpdate.push({
                model_id,
                model_name: artefact_string_value,
                creator
              })
            }
          } else if (this.isAllocationUsageArtefact(artefact_tech_label)) {
            updates.modelsAllocationForUpdate.push({
              model_id,
              gbl_id: this.getGblId(artefact_tech_label),
              percent: artefact_string_value,
              comment: null,
              creator
            })
          } else if (this.isAllocationCommentArtefact(artefact_tech_label)) {
            updates.modelsAllocationForUpdate.push({
              model_id,
              gbl_id: this.getGblId(artefact_tech_label),
              percent: null,
              comment: artefact_string_value,
              creator
            })
          } else if (this.isUsageArtefact(artefact_tech_label)) {
            updates.modelsUsageForUpdate.push({
              ...artefactItem,
              model_id,
              creator
            })
            if (isOriginalSumModel) {
              updatesBySource[MODEL_SOURCES.MRM].modelsUsageForUpdate.push({
                ...artefactItem,
                model_id,
                creator
              })
            }
          } else {
            switch (artefact_tech_label) {
              case 'developing_report':
                updatesBySource[
                  isOriginalSumModel ? MODEL_SOURCES.SUM : MODEL_SOURCES.MRM
                ].artefactsForUpdate.push({
                  model_id,
                  ...artefactItem,
                  creator
                })
                continue
              case 'model_type':
              case 'significance_validity':
              case 'business_customer_departament':
              case 'responsible_for_significance_validity':
              case 'segment_name':
              case 'implementation_segment':
              case 'data_source_description':
              case 'target':
              case 'psi_protocol':
              case 'validation_department':
              case 'plan_validation_type':
              case 'validation_period':
              case 'validation_report_approve_date':
              case 'validation_result':
              case 'validation_result_approve_date':
              case 'auto_validation_result':
              case 'model_changes_info':
              case 'model_desc':
              case 'model_name_validation':
              case 'rfd':
              case 'output_table':
              case 'allocation_assessment_class':
              case 'allocation_assessment_parameters':
              case 'model_risk_coefficient':
              case 'remove_decision':
                updatesBySource[MODEL_SOURCES.MRM].artefactsForUpdate.push({
                  model_id,
                  ...artefactItem,
                  creator
                })
                continue
              case 'project_ref':
              case 'dev_team':
              case 'deploy_team':
              case 'runtime_subsystem':
              case 'buiseness_process_name':
              case 'deploy_system':
                if (isOriginalSumModel) {
                  updatesBySource[MODEL_SOURCES.SUM].artefactsForUpdate.push({
                    model_id,
                    ...artefactItem,
                    creator
                  })
                  continue
                }
            }

            updates.artefactsForUpdate.push({
              model_id,
              ...artefactItem,
              creator
            })
            if (isOriginalSumModel) {
              updatesBySource[MODEL_SOURCES.MRM].artefactsForUpdate.push({
                model_id,
                ...artefactItem,
                creator
              })
            }
          }
        }
      }

      for (const version of versionsForUpdate) {
        await this.saveModelVersion(version.model_id, version.model_version, creator)
      }

      await this.executeDatabaseUpdates(
        updatesBySource[MODEL_SOURCES.SUM],
        MODEL_SOURCES.SUM
      )
      await this.executeDatabaseUpdates(
        updatesBySource[MODEL_SOURCES.MRM],
        MODEL_SOURCES.MRM
      )

      if (modelIds.size) {
        const modelsArray = Array.from(modelIds)

        const fetchStartTime = Date.now()

        try {
          const results = await Promise.all(
            modelsArray.map(async (model_id) => {
              try {
                return await this.getModels({
                  model_id,
                  ignoreModeFilter: true
                })
              } catch (error) {
                throw new Error(
                  `Failed to fetch updated data for model ${model_id}: ${error.message}`
                )
              }
            })
          )

          return [].concat(...results)
        } catch (error) {
          throw error
        }
      }

      return []
    } catch (error) {
      throw error
    }
  }

  private async saveModelVersion(model_id: string, model_version: string, creator: string) {
    const updated = await this.mrmDatabaseService.transaction(async () => {
      // UPDATE сериализует изменения одной карточки. Повтор запроса не создаёт запись в истории.
      const changed = await this.mrmDatabaseService.query(
        `UPDATE models_new SET model_version = :model_version
         WHERE model_id = :model_id AND model_version IS DISTINCT FROM :model_version
         RETURNING model_id`,
        { model_id, model_version }
      )
      if (!changed.length) return false

      const history = await this.mrmDatabaseService.query(
        `WITH version_field AS (
           SELECT artefact_id FROM artefacts WHERE artefact_tech_label = 'model_version'
         ), closed AS (
           UPDATE artefact_realizations_new
           SET effective_to = statement_timestamp()
           WHERE model_id = :model_id AND artefact_id IN (SELECT artefact_id FROM version_field)
             AND effective_to = timestamp '9999-12-31 23:59:59'
         )
         INSERT INTO artefact_realizations_new
           (model_id, artefact_id, artefact_string_value, creator, effective_from)
         SELECT :model_id, artefact_id, :model_version, :creator, statement_timestamp()
         FROM version_field RETURNING artefact_id`,
        { model_id, model_version, creator }
      )
      if (history.length !== 1) throw new Error('Не удалось записать историю версии модели')
      return true
    })
    if (updated) await this.mrmModelService.updateUpdateDate({ model_id, creator })
  }

  async ensureSurrogateModelExists(model_id): Promise<ModelEntity | null> {
    const modelExistsInSum: ModelEntity | null =
      await this.sumModelService.getModelById(model_id)
    if (modelExistsInSum) {
      const modelExistsInMrm: ModelEntity | null =
        await this.mrmModelService.getModelById(model_id)
      if (!modelExistsInMrm) {
        return await this.surrogateModelCreate(model_id)
      }
    }
  }

  mergeArtefacts(modelsArtefacts) {
    return modelsArtefacts.map((modelItem) => {
      const artefactMap = new Map<
        string,
        { stringValues: string[]; valueIds: (number | null)[] }
      >()

      modelItem.artefacts.forEach((artefact) => {
        const {
          artefact_tech_label,
          artefact_string_value,
          artefact_value_id
        } = artefact

        if (!artefactMap.has(artefact_tech_label)) {
          artefactMap.set(artefact_tech_label, {
            stringValues: [],
            valueIds: []
          })
        }

        const entry = artefactMap.get(artefact_tech_label)
        entry.stringValues.push(artefact_string_value)
        entry.valueIds.push(artefact_value_id)
      })

      const mergedArtefacts = Array.from(artefactMap.entries()).map(
        ([label, { stringValues, valueIds }]) => {
          if (stringValues.length === 1) {
            return {
              artefact_tech_label: label,
              artefact_string_value: stringValues[0],
              artefact_value_id: valueIds[0]
            }
          }

          return {
            artefact_tech_label: label,
            artefact_string_value: stringValues,
            artefact_value_id: valueIds
          }
        }
      )

      return {
        ...modelItem,
        artefacts: mergedArtefacts
      }
    })
  }

  async updateModelName(data, source) {
    if (source === MODEL_SOURCES.SUM) {
      await this.sumModelService.updateModelName(data)
    } else if (source === MODEL_SOURCES.MRM) {
      await this.mrmModelService.updateModelName(data)
    } else {
      throw new Error(`Unknown model source: ${source}`)
    }
  }

  async updateModelAllocation(data, source) {
    return this.allocationService.updateAllocation(data, source)
  }

  async executeDatabaseUpdates(updates, source: MODEL_SOURCES) {
    const {
      namesForUpdate = [],
      modelsAllocationForUpdate = [],
      modelsUsageForUpdate = [],
      artefactsForUpdate = []
    } = updates

    try {
      // Update model names
      if (namesForUpdate.length > 0) {
        const nameStartTime = Date.now()

        for (const name of namesForUpdate) {
          await this.updateModelName(name, source)
        }
      }

      // Update artefacts
      if (artefactsForUpdate.length > 0) {
        await this.artefactService.updateArtefact(artefactsForUpdate, source)
      }

      // Update allocations
      if (modelsAllocationForUpdate.length > 0) {
        for (const allocation of modelsAllocationForUpdate) {
          await this.updateModelAllocation(allocation, source)
        }
      }

      // Update usage
      if (modelsUsageForUpdate.length > 0) {
        await this.usageService.updateUsage(modelsUsageForUpdate, source)
      }
    } catch (error) {
      throw error
    }
  }

  private getGblId(label) {
    const map = {
      allocation_kib_usage: 1,
      allocation_smb_usage: 2,
      allocation_rb_usage: 3,
      allocation_kc_usage: 4,
      allocation_other_usage: 5,
      allocation_kib_comment: 1,
      allocation_smb_comment: 2,
      allocation_rb_comment: 3,
      allocation_kc_comment: 4,
      allocation_other_comment: 5
    }
    return map[label]
  }

  private createModelTypeDictionary(
    modelTypes: ModelType[]
  ): Record<string, number> {
    const dictionary: Record<string, number> = {}

    modelTypes.forEach((type) => {
      dictionary[type.name] = type.id
    })

    return dictionary
  }

  private async fetchAndMergeModels(
    date: string | null,
    model_id?: string | null
  ): Promise<Model[]> {
    const filterDate = date || null
    const sumModels = await this.sumDatabaseService.query(getSumModels, {
      filter_date: filterDate,
      model_id,
      use_previous_year_for_q4: canEditQuarter(4, new Date().getFullYear() - 1)
    })
    const mrmModels = await this.mrmDatabaseService.query(getSumRmModels, {
      filter_date: filterDate,
      model_id,
      use_previous_year_for_q4: canEditQuarter(4, new Date().getFullYear() - 1)
    })

    return await this.mergeSumAndMrmModels(
      sumModels,
      mrmModels,
      'system_model_id',
      filterDate
    )
  }

  private async mergeSumAndMrmModels(
    sumModels: Model[],
    mrmModels: Model[],
    prop: string,
    filterDate: string | null
  ): Promise<Model[]> {
    // Prefetch maps via dedicated service and merge via merge service (DI preferred; dynamic import used here)
    const { ModelMergePrefetchService } = await import(
      './services/model-merge-prefetch.service'
    )
    const { ModelMergeService } = await import('./services/model-merge.service')
    const prefetch = new ModelMergePrefetchService(
      this.sumDatabaseService,
      this.mrmDatabaseService
    )
    const { sumMap, mrmMap } = await prefetch.buildMergeMaps(
      sumModels,
      mrmModels,
      filterDate
    )

    const merger = new ModelMergeService()
    return await merger.mergeModels(sumModels, mrmModels, filterDate, {
      sumMap,
      mrmMap
    })
  }

  private async formatResults(models: Model[]): Promise<Model[]> {
    const artefacts: Artefact[] = await this.getArtefactLabels()

    return models.map((model: Model): Model => {
      Object.keys(model).forEach((techLabel) => {
        const artefact = artefacts.find(
          ({ artefact_tech_label }) => artefact_tech_label === techLabel
        )

        if (artefact) {
          const artefactTechLabel = artefact.artefact_tech_label
          const artefactTypeId = artefact.artefact_type_id
          const value = model[techLabel]

          if (ArtefactFormatting[artefactTypeId]) {
            switch (ArtefactFormatting[artefactTypeId]) {
              case ArtefactFormattingType.TEXT:
                model[techLabel] = ModelsService.formatStringField(value)
                break
              case ArtefactFormattingType.DATE:
                model[techLabel] = ModelsService.formatDateField(value)
                break
              case ArtefactFormattingType.NUMBER:
                model[techLabel] = ModelsService.formatNumberField(value)
                break
              default:
                break
            }
          }

        }
      })

      this.applyDisplayedDeleteStatus(model)

      return model
    })
  }

  private static formatDateField(value: string | null): string | null {
    if (value === null) return null
    return isValidDate(value) ? formatDateTime(parseDate(value)) : ''
  }

  private static formatStringField(
    value: number | string | null
  ): string | null {
    if (value === null) return null
    return String(value)
  }

  private static formatNumberField(value: number | null): string | null {
    if (value === null) return null
    return String(value)
  }

  private isMrmDeleteStatusForDisplay(deleteStatus?: string | null): boolean {
    return (
      deleteStatus === MODEL_STATUS.PENDING_DELETE ||
      deleteStatus === MODEL_STATUS.CREATION_ERROR
    )
  }

  private applyDisplayedDeleteStatus(model: Model): void {
    if (model.model_source !== MODEL_SOURCES.MRM) return
    if (!this.isMrmDeleteStatusForDisplay(model.delete_status)) return

    model.model_status = model.delete_status
  }

  private groupResultsByModelIdAndSource(
    firstDateResults: Model[],
    secondDateResults: Model[]
  ): GroupedResults {
    const groupedResults: GroupedResults = {}

    const allResults = [...firstDateResults, ...secondDateResults]
    const allKeys = new Set(
      allResults.map(
        (result) => `${result.system_model_id}:${result.model_source}`
      )
    )

    allKeys.forEach((key) => {
      const firstDateModel =
        firstDateResults.find(
          (result) => `${result.system_model_id}:${result.model_source}` === key
        ) || null
      const secondDateModel =
        secondDateResults.find(
          (result) => `${result.system_model_id}:${result.model_source}` === key
        ) || null

      groupedResults[key] = []

      if (firstDateModel) {
        groupedResults[key].push(firstDateModel)
      } else {
        groupedResults[key].push({})
      }

      if (secondDateModel) {
        groupedResults[key].push(secondDateModel)
      } else {
        groupedResults[key].push({})
      }
    })

    return groupedResults
  }

  async getArtefactLabels(): Promise<Artefact[]> {
    const result = await this.mrmDatabaseService.query(getSumRmArtefacts, [])
    const processedArtefacts = this.processArtefactData(result)

    return [...pseudoArtefacts, ...processedArtefacts]
  }

  private processArtefactData(data: any[]): Artefact[] {
    return data.reduce((prev: Artefact[], curr: any) => {
      const lastArtefact = prev[prev.length - 1]

      if (!lastArtefact || lastArtefact.artefact_id !== curr.artefact_id) {
        const newArtefact: Artefact = applyArtefactTypeOverrides({
          artefact_id: curr.artefact_id,
          artefact_tech_label: curr.artefact_tech_label,
          artefact_label: curr.artefact_label,
          is_edit_flg: curr.is_edit_flg,
          artefact_desc: curr.artefact_desc,
          artefact_type_id: curr.artefact_type_id,
          artefact_type_desc: curr.artefact_type_desc,
          values: []
        })
        prev.push(newArtefact)
      }

      const artefactValue: ArtefactValue = {
        artefact_id: curr.artefact_id,
        is_active_flag: curr.is_active_flag,
        artefact_parent_value_id: curr.artefact_parent_value_id,
        artefact_value_id: curr.artefact_value_id,
        artefact_value: curr.artefact_value
      }

      if (artefactValue.artefact_value_id) {
        prev[prev.length - 1].values.push(artefactValue)
      }

      return prev
    }, [])
  }
}
