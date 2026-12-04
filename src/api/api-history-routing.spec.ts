import { ApiService } from './api.service'
import { sql as getSumModelHistorySql } from './sql/models/sum/history'
import { sql as getSumRmModelHistorySql } from './sql/models/sum-rm/history'
import { ModelArtefactHistoryDto, ModelSource } from './dto/index.dto'
import { ArtefactHistorySourceService } from 'src/modules/artefacts/services'
import { sql as loadHistorySourceSql } from 'src/modules/artefacts/sql/load-artefact-history-source'

jest.mock('@nestjs/axios', () => ({ HttpService: jest.fn() }))

describe('getModelHistory: маршрутизация по матрице источников', () => {
  let service: ApiService
  let sumQuery: jest.Mock
  let mrmQuery: jest.Mock
  let matrixQuery: jest.Mock

  const modelId = '84bd5f25-e422-11f1-9000-a273b14e1845'
  const historyRow = {
    artefact_id: '922',
    artefact_string_value: 'true',
    effective_from: '2026-11-19T10:00:00.000Z',
    creator: 'test_ds_lead'
  }

  const buildQuery = (
    label: string,
    source?: ModelSource
  ): ModelArtefactHistoryDto =>
    ({
      model_id: modelId,
      artefact_tech_label: label,
      ...(source !== undefined ? { model_source: source } : {})
    } as ModelArtefactHistoryDto)

  beforeEach(() => {
    sumQuery = jest.fn().mockResolvedValue([historyRow])
    mrmQuery = jest.fn().mockResolvedValue([historyRow])
    matrixQuery = jest.fn()
    service = new ApiService(
      null,
      { query: sumQuery } as any,
      { query: mrmQuery } as any,
      null,
      null,
      new ArtefactHistorySourceService({ query: matrixQuery } as any)
    )
  })

  const expectLookup = (label: string, source: ModelSource) => {
    expect(matrixQuery).toHaveBeenCalledTimes(1)
    expect(matrixQuery).toHaveBeenCalledWith(loadHistorySourceSql, {
      artefact_tech_label: label,
      model_source: source
    })
  }

  describe.each(['digital_assistant', 'personal_data_flg'])('%s', (label) => {
    it('читает историю модели СУМ из СУМ', async () => {
      matrixQuery.mockResolvedValue([{ history_source: 'sum' }])
      const result = await service.getModelHistory(
        buildQuery(label, ModelSource.SUM)
      )

      expectLookup(label, ModelSource.SUM)
      expect(sumQuery).toHaveBeenCalledTimes(1)
      expect(sumQuery).toHaveBeenCalledWith(getSumModelHistorySql, {
        model_id: modelId,
        artefact_tech_label: label,
        sum_artefact_id: null,
        cutover_at: null
      })
      expect(mrmQuery).not.toHaveBeenCalled()
      expect(result).toEqual([
        expect.objectContaining({
          artefact_id: 922,
          artefact_value: 'true',
          change_source: 'sum',
          editor: { username: 'test_ds_lead' }
        })
      ])
    })

    it.each([ModelSource.SUM_RM, undefined])(
      'читает историю из СУМ-РМ при model_source=%s',
      async (source) => {
        matrixQuery.mockResolvedValue([{ history_source: 'mrm' }])
        const result = await service.getModelHistory(buildQuery(label, source))

        expectLookup(label, ModelSource.SUM_RM)
        expect(mrmQuery).toHaveBeenCalledTimes(1)
        expect(mrmQuery).toHaveBeenCalledWith(getSumRmModelHistorySql, {
          model_id: modelId,
          artefact_tech_label: label
        })
        expect(sumQuery).not.toHaveBeenCalled()
        expect(result).toEqual([
          expect.objectContaining({ change_source: 'mrm' })
        ])
      }
    )
  })

  it('возвращает пустую историю отчёта СУМ при отсутствии строки матрицы', async () => {
    matrixQuery.mockResolvedValue([])
    const result = await service.getModelHistory(
      buildQuery('developing_report', ModelSource.SUM)
    )

    expectLookup('developing_report', ModelSource.SUM)
    expect(result).toEqual([])
    expect(sumQuery).not.toHaveBeenCalled()
    expect(mrmQuery).not.toHaveBeenCalled()
  })

  it('читает историю отчёта СУМ-РМ только из СУМ-РМ', async () => {
    matrixQuery.mockResolvedValue([{ history_source: 'mrm' }])
    const result = await service.getModelHistory(
      buildQuery('developing_report', ModelSource.SUM_RM)
    )

    expectLookup('developing_report', ModelSource.SUM_RM)
    expect(mrmQuery).toHaveBeenCalledWith(getSumRmModelHistorySql, {
      model_id: modelId,
      artefact_tech_label: 'developing_report'
    })
    expect(sumQuery).not.toHaveBeenCalled()
    expect(result).toHaveLength(1)
  })

  it('учитывает источник mrm из матрицы даже у модели СУМ', async () => {
    matrixQuery.mockResolvedValue([{ history_source: 'mrm' }])
    await service.getModelHistory(buildQuery('test_label', ModelSource.SUM))

    expectLookup('test_label', ModelSource.SUM)
    expect(mrmQuery).toHaveBeenCalledWith(getSumRmModelHistorySql, {
      model_id: modelId,
      artefact_tech_label: 'test_label'
    })
    expect(sumQuery).not.toHaveBeenCalled()
  })
})
