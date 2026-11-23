import { ModelDisplayModeService } from './model-display-mode.service'
import { MODEL_DISPLAY_MODES, MODEL_SOURCES, MODEL_STATUS } from 'src/system/common/constants'

describe('ModelDisplayModeService: recalibration statuses from SUM worker', () => {
  const service = new ModelDisplayModeService()

  it('places a SUM-RM worker creation error into the creation-error mode', () => {
    const model = {
      model_source: MODEL_SOURCES.MRM,
      model_status: MODEL_STATUS.CREATION_ERROR,
      delete_status: null
    }
    expect(service.getDisplayMode(model)).toBe(MODEL_DISPLAY_MODES.CREATION_ERROR)
    expect(service.filterModels([model], [MODEL_DISPLAY_MODES.ACTIVE])).toEqual([])
  })

  it('preserves archive and existing manual delete-state modes', () => {
    expect(service.getDisplayMode({
      model_source: MODEL_SOURCES.MRM, model_status: MODEL_STATUS.ARCHIVE
    })).toBe(MODEL_DISPLAY_MODES.ARCHIVE)
    expect(service.getDisplayMode({
      model_source: MODEL_SOURCES.MRM, delete_status: MODEL_STATUS.CREATION_ERROR
    })).toBe(MODEL_DISPLAY_MODES.CREATION_ERROR)
    expect(service.getDisplayMode({
      model_source: MODEL_SOURCES.MRM, delete_status: MODEL_STATUS.PENDING_DELETE
    })).toBe(MODEL_DISPLAY_MODES.PENDING_DELETE)
  })

  it('keeps ordinary models active', () => {
    for (const model_source of [MODEL_SOURCES.SUM, MODEL_SOURCES.MRM]) {
      expect(service.getDisplayMode({ model_source, model_status: 'Внедрена в ПИМ' }))
        .toBe(MODEL_DISPLAY_MODES.ACTIVE)
    }
  })
})
