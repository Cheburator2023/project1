import { ApiService } from './api.service'
import { sql as getSumModelHistorySql } from './sql/models/sum/history'
import { sql as getSumRmModelHistorySql } from './sql/models/sum-rm/history'
import { TECH_LABELS_HISTORY_ONLY_IN_SUM_RM } from './constants'
import { ModelArtefactHistoryDto, ModelSource } from './dto/index.dto'

jest.mock('@nestjs/axios', () => ({ HttpService: jest.fn() }))

/**
 * регрессионный тест маршрутизации истории изменений
 * для артефактов «Цифровой помощник» (digital_assistant) и
 * «Наличие персональных данных по модели» (personal_data_flg).
 *
 * Требование ТЗ: история синхронизируется — для СУМ-модели (model_source='sum')
 * история da/pd должна читаться из sumd БЕЗ редактирования в СУРМ;
 * для СУРМ-модели (model_source='sum-rm') — из mrms.
 * Аналог models-update-sync-routing.spec.ts для чтения истории.
 */
describe('getModelHistory routing for digital_assistant / personal_data_flg', () => {
  let service: ApiService
  let sumQuery: jest.Mock
  let mrmQuery: jest.Mock

  const historyRow = {
    artefact_id: '922',
    artefact_string_value: 'true',
    effective_from: '2026-11-19T10:00:00.000Z',
    creator: 'test_ds_lead'
  }

  const buildQuery = (
    artefactTechLabel: string,
    modelSource?: ModelSource
  ): ModelArtefactHistoryDto =>
    ({
      model_id: '84bd5f25-e422-11f1-9000-a273b14e1845',
      artefact_tech_label: artefactTechLabel,
      ...(modelSource !== undefined ? { model_source: modelSource } : {})
    } as ModelArtefactHistoryDto)

  beforeEach(() => {
    sumQuery = jest.fn().mockResolvedValue([historyRow])
    mrmQuery = jest.fn().mockResolvedValue([historyRow])
    service = new ApiService(
      null,
      { query: sumQuery } as any,
      { query: mrmQuery } as any,
      null,
      null
    )
  })

  it('da/pd не входят в TECH_LABELS_HISTORY_ONLY_IN_SUM_RM (история доступна в sumd)', () => {
    expect(TECH_LABELS_HISTORY_ONLY_IN_SUM_RM).not.toContain(
      'digital_assistant'
    )
    expect(TECH_LABELS_HISTORY_ONLY_IN_SUM_RM).not.toContain(
      'personal_data_flg'
    )
  })

  describe.each(['digital_assistant', 'personal_data_flg'])('%s', (label) => {
    it('model_source=sum → запрос истории в sumd (СУМ), mrms не вызывается', async () => {
      const result = await service.getModelHistory(
        buildQuery(label, ModelSource.SUM)
      )

      expect(sumQuery).toHaveBeenCalledTimes(1)
      expect(sumQuery).toHaveBeenCalledWith(getSumModelHistorySql, {
        model_id: '84bd5f25-e422-11f1-9000-a273b14e1845',
        artefact_tech_label: label
      })
      expect(mrmQuery).not.toHaveBeenCalled()

      // история из sumd доходит до ответа без правки в СУРМ
      expect(result).toHaveLength(1)
      expect(result[0]).toEqual(
        expect.objectContaining({
          artefact_id: 922,
          artefact_value: 'true',
          editor: { username: 'test_ds_lead' }
        })
      )
    })

    it('model_source=sum-rm → запрос истории в mrms (СУРМ), sumd не вызывается', async () => {
      const result = await service.getModelHistory(
        buildQuery(label, ModelSource.SUM_RM)
      )

      expect(mrmQuery).toHaveBeenCalledTimes(1)
      expect(mrmQuery).toHaveBeenCalledWith(getSumRmModelHistorySql, {
        model_id: '84bd5f25-e422-11f1-9000-a273b14e1845',
        artefact_tech_label: label
      })
      expect(sumQuery).not.toHaveBeenCalled()
      expect(result).toHaveLength(1)
    })

    it('model_source не передан → дефолт sum-rm (mrms), sumd не вызывается', async () => {
      await service.getModelHistory(buildQuery(label))

      expect(mrmQuery).toHaveBeenCalledTimes(1)
      expect(mrmQuery).toHaveBeenCalledWith(
        getSumRmModelHistorySql,
        expect.objectContaining({ artefact_tech_label: label })
      )
      expect(sumQuery).not.toHaveBeenCalled()
    })
  })

  it('лейблы из TECH_LABELS_HISTORY_ONLY_IN_SUM_RM даже для sum читаются из mrms', async () => {
    const gatedLabel = TECH_LABELS_HISTORY_ONLY_IN_SUM_RM[0]

    await service.getModelHistory(buildQuery(gatedLabel, ModelSource.SUM))

    expect(mrmQuery).toHaveBeenCalledTimes(1)
    expect(mrmQuery).toHaveBeenCalledWith(
      getSumRmModelHistorySql,
      expect.objectContaining({ artefact_tech_label: gatedLabel })
    )
    expect(sumQuery).not.toHaveBeenCalled()
  })
})
