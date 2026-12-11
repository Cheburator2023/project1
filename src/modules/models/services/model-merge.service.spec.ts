import { ModelMergeService } from './model-merge.service'

describe('ModelMergeService: COMMON-4 recalibrations', () => {
  const service = new ModelMergeService()

  it('takes only state from SUM and preserves the SUM-RM card as-is', async () => {
    const mrm = {
      system_model_id: 'recalibration', model_source: 'sum-rm',
      model_name: 'Исходное название', model_version: '7',
      create_date: '2023-01-02 13:14:15.123456', root_model_id: '42',
      model_alias: 'original-alias', models_is_active_flg: '1',
      model_desc: 'Исходное описание', rfd: 'COMMON-4'
    }
    const state = {
      model_status: 'Архив', model_stage: null,
      model_status_history: [{ status: 'Архив' }], model_stage_history: []
    }
    const [actual] = await service.mergeModels([{
      ...mrm, ...state, model_source: 'sum', model_name: 'technical name',
      root_model_id: '999999', models_is_active_flg: '0',
      rfd: 'must not replace MRM', is_recalibration_state_only: true
    }], [mrm], null)
    expect(actual).toEqual({ ...mrm, ...state })
  })

  it('does not expose technical SUM rows without a SUM-RM card', async () => {
    expect(await service.mergeModels([{
      system_model_id: 'orphan', is_recalibration_state_only: true
    }], [], null)).toEqual([])
  })

  it('uses the new SUM report and its file name when the registry value is blank', async () => {
    const [card] = await service.mergeModels([{
      system_model_id: 'id', model_source: 'sum', developing_report: 'file-id',
      developing_report_file_name: 'Отчёт.docx'
    }], [{
      system_model_id: 'id', model_source: 'sum-rm', developing_report: ' ',
      developing_report_file_name: null
    }], null)
    expect(card.developing_report).toBe('file-id')
    expect(card.developing_report_file_name).toBe('Отчёт.docx')
  })

  it('preserves normal SUM priority for ordinary cards', async () => {
    const [actual] = await service.mergeModels([{
      system_model_id: 'regular', model_source: 'sum', model_name: 'SUM',
      is_recalibration_state_only: false
    }], [{ system_model_id: 'regular', model_source: 'sum-rm', model_name: 'MRM' }], null)
    expect(actual.model_source).toBe('sum')
    expect(actual.model_name).toBe('SUM')
    expect(actual).not.toHaveProperty('is_recalibration_state_only')
  })
})
