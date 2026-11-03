// COMMON-148 (T1): СУМ. Атрибуты «Цифровой помощник» и «Наличие персональных данных по модели».
//
// Реестр ID (вопрос владельца №2 закрыт, риск принят — ревью Т1 п.5):
//   922  artefact digital_assistant  («Цифровой помощник»)
//   923  artefact personal_data_flg  («Наличие персональных данных по модели»)
//
// Формат хранения (ревью Т1 п.3): boolean-паттерн СУМ — строка 'true'/'false' в
// ARTEFACT_STRING_VALUE, словарь ARTEFACT_VALUES не создаётся; «Да»/«Нет» — только отображение.
//
// Дефолт «Нет» (ревью Т1 п.2): DB-default (ARTEFACT_DEFAULT_VALUE) не используется —
// для новых моделей значение 'false' проставляет СУМ-backend (applyCreationDefaults, тикет T2);
// для существующих моделей поле пустое до первого редактирования (backfill отменён владельцем).
//
// ARTEFACT_CONTEXT (ревью Т1 п.8): информационное поле ('ds_lead, ds' — целевые роли),
// права редактирования определяет userCanWrite, а не контекст.
//
// Защита вставок (ревью Т1 п.4): unique-констрейнта на artefact_tech_label нет (только pkey
// по artefact_id) — конфликт ID/tech_label даёт явный EXCEPTION, повторный прогон — no-op.
const addDigitalAssistantAndPersonalDataArtefactsInSumSql: string = `
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM artefacts WHERE artefact_tech_label = 'digital_assistant' AND artefact_id <> 922)
       OR EXISTS (SELECT 1 FROM artefacts WHERE artefact_id = 922 AND artefact_tech_label <> 'digital_assistant') THEN
        RAISE EXCEPTION 'COMMON-148: конфликт ID/tech_label для digital_assistant (ожидается artefact_id = 922)';
    END IF;
    IF EXISTS (SELECT 1 FROM artefacts WHERE artefact_tech_label = 'personal_data_flg' AND artefact_id <> 923)
       OR EXISTS (SELECT 1 FROM artefacts WHERE artefact_id = 923 AND artefact_tech_label <> 'personal_data_flg') THEN
        RAISE EXCEPTION 'COMMON-148: конфликт ID/tech_label для personal_data_flg (ожидается artefact_id = 923)';
    END IF;
END
$$;

INSERT INTO artefacts (
    artefact_id,
    artefact_tech_label,
    artefact_label,
    artefact_desc,
    is_main_info_flg,
    is_class_flg,
    artefact_type_id,
    artefact_context,
    artefact_business_group_id,
    is_multi_fill_flg,
    artefact_parent_id,
    artefact_parent_value,
    artefact_default_value,
    is_default_value_flg,
    artefact_hint,
    is_edit_flg,
    artefact_regular_expression
)
SELECT v.artefact_id, v.artefact_tech_label, v.artefact_label, v.artefact_desc,
       v.is_main_info_flg, v.is_class_flg, v.artefact_type_id, v.artefact_context,
       v.artefact_business_group_id, v.is_multi_fill_flg, NULL, NULL,
       NULL, '0', NULL, v.is_edit_flg, NULL
  FROM (VALUES
        (922, 'digital_assistant', 'Цифровой помощник', 'Укажите цифровой помощник',
         '1', '0', 6, 'ds_lead, ds', 1, '0', '1'),
        (923, 'personal_data_flg', 'Наличие персональных данных по модели', 'Укажите наличие персональных данных по модели',
         '1', '0', 6, 'ds_lead, ds', 1, '0', '1')
       ) AS v(artefact_id, artefact_tech_label, artefact_label, artefact_desc,
              is_main_info_flg, is_class_flg, artefact_type_id, artefact_context,
              artefact_business_group_id, is_multi_fill_flg, is_edit_flg)
 WHERE NOT EXISTS (
       SELECT 1 FROM artefacts existing
        WHERE existing.artefact_tech_label = v.artefact_tech_label
       );

INSERT INTO artefact_x_bpmn (artefact_id, bpmn_name)
SELECT artefact_id, bpmn_name
  FROM (VALUES (922, 'initialization'), (923, 'initialization')) AS v(artefact_id, bpmn_name)
 WHERE NOT EXISTS (
       SELECT 1
         FROM artefact_x_bpmn existing
        WHERE existing.artefact_id = v.artefact_id
          AND existing.bpmn_name = v.bpmn_name
       );
`

export { addDigitalAssistantAndPersonalDataArtefactsInSumSql }
