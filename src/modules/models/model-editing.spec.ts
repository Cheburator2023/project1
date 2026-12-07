import { BadRequestException, ForbiddenException } from '@nestjs/common'
import { ModelsService } from './models.service'

jest.mock('@nestjs/axios', () => ({ HttpService: jest.fn() }))

describe('model editing rules', () => {
  const database = {
    query: jest.fn().mockResolvedValue([{}]),
    transaction: jest.fn((fn) => fn())
  }
  const sum = { getModelById: jest.fn() }
  const service = new ModelsService(
    sum as any,
    { updateUpdateDate: jest.fn() } as any,
    null,
    null,
    null,
    null,
    null,
    null,
    database as any,
    null
  )
  const getCurrent = jest.spyOn(service as any, 'fetchAndMergeModels')
  const item = (
    artefact_tech_label: string,
    artefact_string_value: string
  ) => ({
    artefact_tech_label,
    artefact_string_value,
    artefact_value_id: null
  })
  const update = (artefacts, group = 'validator', source = 'sum-rm') =>
    service.modelsUpdate(
      [{ model_id: 'id', model_source: source, artefacts }],
      { name: 'test', groups: [group] }
    )

  beforeEach(() => {
    jest.clearAllMocks()
    sum.getModelById.mockResolvedValue(null)
    getCurrent.mockResolvedValue([
      { model_source: 'sum-rm', active_model: '0' }
    ])
    jest.spyOn(service, 'executeDatabaseUpdates').mockResolvedValue(undefined)
    jest.spyOn(service, 'getModels').mockResolvedValue([])
    jest.spyOn(service, 'ensureSurrogateModelExists').mockResolvedValue(null)
  })

  it.each([
    ['validator', 'нд'],
    ['validator_lead', '3.0.2'],
    ['business_customer', '0']
  ])('persists free text for %s', async (role, version) => {
    await update([item('model_version', version)], role)
    expect(database.transaction).toHaveBeenCalledTimes(1)
    expect(database.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO artefact_realizations_new'),
      { model_id: 'id', model_version: version, creator: 'test' }
    )
    expect(database.query).toHaveBeenCalledWith(
      expect.stringContaining('UPDATE models_new'),
      expect.objectContaining({ model_id: 'id', model_version: version })
    )
  })

  it('allows a SURM version when SUM stores only recalibration state', async () => {
    sum.getModelById.mockResolvedValue({ model_desc: 'mrms_recalibration_state' })
    await update([item('model_version', '3.0.2')], 'validator_lead')
    expect(database.transaction).toHaveBeenCalledTimes(1)
  })

  it('does not append history when the same version was saved concurrently', async () => {
    database.query.mockResolvedValueOnce([])
    await update([item('model_version', '3.0.2')])
    expect(database.query).toHaveBeenCalledTimes(1)
  })

  it('fails the transaction if no version artefact was found', async () => {
    database.query.mockResolvedValueOnce([{}]).mockResolvedValueOnce([])
    await expect(update([item('model_version', 'нд')])).rejects.toThrow('историю версии')
    expect(service.executeDatabaseUpdates).not.toHaveBeenCalled()
  })

  it('protects a SUM model even when only its surrogate is visible in the registry', async () => {
    sum.getModelById.mockResolvedValue({ model_id: 'id' })
    await expect(update([item('model_version', '2')])).rejects.toThrow(ForbiddenException)
    expect(database.query).not.toHaveBeenCalled()
  })

  it.each(['sum', 'sum-rm'])(
    'protects SUM versions with request source %s',
    async (source) => {
      getCurrent.mockResolvedValue([{ model_source: 'sum' }])
      await expect(
        update([item('model_version', 'нд')], 'validator', source)
      ).rejects.toThrow(ForbiddenException)
      expect(database.query).not.toHaveBeenCalled()
    }
  )

  it.each([
    ['model_version', 'ds'],
    ['model_version_validation', 'validator']
  ])('rejects changes to %s by %s', async (field, group) => {
    await expect(update([item(field, '1')], group)).rejects.toThrow(
      ForbiddenException
    )
    expect(database.query).not.toHaveBeenCalled()
  })

  it.each(['sum', 'sum-rm'])(
    'validates stored and submitted fields before activating %s',
    async (source) => {
      const current = {
        model_source: source,
        model_version: 'нд',
        developing_report: 'Отчет',
        model_name_validation: 'A',
        model_desc: 'A',
        business_customer: 'A',
        business_customer_departament: 'A',
        group_company: 'A',
        significance_validity: 'A',
        model_type: 'A',
        model_risk_type: 'A',
        responsible_for_significance_validity: 'A',
        implementation_segment: 'A',
        implementation_validity: 'A',
        validity_approve: 'A',
        ds_department: 'A'
      }
      getCurrent.mockResolvedValue([current])
      await expect(
        update(
          [item('active_model', '1'), item('developing_report', '  ')],
          'ds',
          source
        )
      ).rejects.toThrow(BadRequestException)
      getCurrent.mockResolvedValue([{ ...current, model_version: null }])
      await expect(
        update([item('active_model', '1')], 'ds', source)
      ).rejects.toThrow('model_version')
      expect(service.executeDatabaseUpdates).not.toHaveBeenCalled()
      if (source === 'sum-rm') {
        getCurrent.mockResolvedValue([{ ...current, model_version: '', developing_report: null,
          implementation_validity: null, business_customer_departament: null, model_desc: null }])
        await update([
          item('active_model', '1'), item('model_version', '3.0.2'),
          item('developing_report', 'Отчёт'), item('implementation_validity', '07.12.2026'),
          item('business_customer_departament', 'Отдел'), item('model_desc', 'Описание')
        ], 'validator_lead', source)
      } else {
        getCurrent.mockResolvedValue([{ ...current, developing_report: null,
          developing_report_file_name: 'Отчёт.docx' }])
        await update([item('active_model', '1')], 'business_customer', source)
      }
      expect(service.executeDatabaseUpdates).toHaveBeenCalled()
    }
  )
})
