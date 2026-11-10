import { ModelsService } from './models.service'

jest.mock('@nestjs/axios', () => ({ HttpService: jest.fn() }))

describe('modelsUpdate routing for digital_assistant / personal_data_flg', () => {
  let service: ModelsService
  let executeDatabaseUpdates: jest.SpyInstance

  const booleanArtefacts = [
    {
      artefact_tech_label: 'digital_assistant',
      artefact_string_value: 'true',
      artefact_value_id: null
    },
    {
      artefact_tech_label: 'personal_data_flg',
      artefact_string_value: 'false',
      artefact_value_id: null
    }
  ]

  beforeEach(() => {
    service = new ModelsService(
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    )
    executeDatabaseUpdates = jest
      .spyOn(service as any, 'executeDatabaseUpdates')
      .mockResolvedValue(undefined)
    jest
      .spyOn(service as any, 'ensureSurrogateModelExists')
      .mockResolvedValue(null)
    jest.spyOn(service, 'getModels').mockResolvedValue([])
  })

  it('routes both boolean artefacts to SUM and MRM for a SUM model', async () => {
    await service.modelsUpdate(
      [
        {
          model_id: 'model-sum-1',
          model_source: 'sum',
          artefacts: booleanArtefacts
        }
      ],
      { name: 'test' } as any
    )
    expect(executeDatabaseUpdates).toHaveBeenCalledTimes(2)

    const [sumUpdates, mrmUpdates] = executeDatabaseUpdates.mock.calls.map(
      (call) => call[0]
    )
    const sumLabels = sumUpdates.artefactsForUpdate.map(
      (artefact) => artefact.artefact_tech_label
    )
    const mrmLabels = mrmUpdates.artefactsForUpdate.map(
      (artefact) => artefact.artefact_tech_label
    )

    expect(sumLabels).toEqual(
      expect.arrayContaining(['digital_assistant', 'personal_data_flg'])
    )
    expect(mrmLabels).toEqual(
      expect.arrayContaining(['digital_assistant', 'personal_data_flg'])
    )
  })

  it('routes both boolean artefacts to MRM only for a SURM model', async () => {
    await service.modelsUpdate(
      [
        {
          model_id: 'model-rm-1',
          model_source: 'sum-rm',
          artefacts: booleanArtefacts
        }
      ],
      { name: 'test' } as any
    )
    expect(executeDatabaseUpdates).toHaveBeenCalledTimes(2)

    const [sumUpdates, mrmUpdates] = executeDatabaseUpdates.mock.calls.map(
      (call) => call[0]
    )

    expect(sumUpdates.artefactsForUpdate).toEqual([])
    expect(
      mrmUpdates.artefactsForUpdate.map(
        (artefact) => artefact.artefact_tech_label
      )
    ).toEqual(
      expect.arrayContaining(['digital_assistant', 'personal_data_flg'])
    )
  })

  it('passes the boolean string value through unchanged', async () => {
    await service.modelsUpdate(
      [
        {
          model_id: 'model-sum-2',
          model_source: 'sum',
          artefacts: [
            {
              artefact_tech_label: 'digital_assistant',
              artefact_string_value: 'true',
              artefact_value_id: null
            }
          ]
        }
      ],
      { name: 'test' } as any
    )
    expect(executeDatabaseUpdates).toHaveBeenCalledTimes(2)

    const [sumUpdates] = executeDatabaseUpdates.mock.calls.map(
      (call) => call[0]
    )
    const [routed] = sumUpdates.artefactsForUpdate

    expect(routed).toEqual(
      expect.objectContaining({
        artefact_tech_label: 'digital_assistant',
        artefact_string_value: 'true',
        artefact_value_id: null
      })
    )
  })
})
