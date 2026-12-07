import { BadRequestException, ForbiddenException } from '@nestjs/common'
import { USER_ROLES } from 'src/system/common/constants/user-roles.constants'

const versionEditors: string[] = [
  USER_ROLES.BUSINESS_CUSTOMER,
  USER_ROLES.VALIDATOR_LEAD,
  USER_ROLES.VALIDATOR
]

export const canEditSurmVersion = (groups: string[] = []) =>
  groups.some((group) => versionEditors.includes(group))

type EditItem = { artefact_tech_label: string; artefact_string_value: unknown }

export function getModelEdits(items: EditItem[], groups: string[] = []) {
  const values: Record<string, unknown> = Object.create(null)
  for (const {
    artefact_tech_label: name,
    artefact_string_value: value
  } of items) {
    if (
      name === 'model_version_validation' ||
      (name === 'model_version' && !canEditSurmVersion(groups))
    ) {
      throw new ForbiddenException('Нет прав на редактирование версии модели')
    }
    if (
      name === 'model_version' &&
      (typeof value !== 'string' || name in values)
    ) {
      throw new BadRequestException(
        'Версия модели должна быть одним текстовым значением'
      )
    }
    if (
      name === 'active_model' &&
      (name in values ||
        !['0', '1', ''].includes(String(value)) ||
        Array.isArray(value))
    ) {
      throw new BadRequestException(
        'Некорректное значение признака действующей модели'
      )
    }
    values[name] = value
  }
  return values
}

export function validateActiveModel(model: Record<string, unknown>) {
  if (String(model.active_model) !== '1') return

  const required = [
    'model_name_validation',
    'model_desc',
    'business_customer',
    'business_customer_departament',
    'group_company',
    'significance_validity',
    'model_type',
    'model_risk_type',
    'responsible_for_significance_validity',
    'implementation_segment',
    'implementation_validity',
    'validity_approve',
    'ds_department',
    'model_version'
  ]
  const hasValue = (key: string) =>
    [model[key]].flat().some((value) => String(value ?? '').trim() !== '')
  if (!hasValue('developing_report') &&
      !(model.model_source === 'sum' && hasValue('developing_report_file_name'))) {
    required.push('developing_report')
  }
  const creditRisk = model.model_risk_type === 'Кредитный риск'
  if (creditRisk && model.model_type === 'Риск-модели')
    required.push('rating_model')
  if (
    creditRisk &&
    (model.model_type === 'Модели ВПОДК' ||
      (model.model_type === 'Риск-модели' && model.rating_model === 'Да'))
  ) {
    required.push(
      'rating_system_name',
      'description_rating_system',
      'model_indicator',
      'calibration_version',
      'calibration_date',
      'degree_of_regulatory_supervision',
      'model_id_from_model_owner',
      'classification_rs_algorithm_by_asset_classes',
      'classification_of_rs_by_order_of_application_within_pvr',
      'credit_risk_component',
      'goals_using_results_of_work_rs',
      'name_and_version_rating_system'
    )
    if (!hasValue('impact_coverage') && !hasValue('materiality_rate')) {
      required.push('impact_coverage', 'materiality_rate')
    }
    if (
      model.classification_of_rs_by_order_of_application_within_pvr ===
      'Рейтинговые системы, подлежащие согласованию Регулятором'
    ) {
      required.push(
        'regulatory_code_rs_pvr',
        'regulatory_code_model_pvr',
        'internal_model_number',
        'regulatory_class',
        'regulatory_subclass'
      )
    }
  }
  const missing = required.filter((key) => !hasValue(key))
  if (missing.length) {
    throw new BadRequestException(
      'Не заполнены обязательные поля действующей модели: ' + missing.join(', ')
    )
  }
}
