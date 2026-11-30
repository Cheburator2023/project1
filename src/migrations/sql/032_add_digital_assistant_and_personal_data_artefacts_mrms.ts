const addDigitalAssistantAndPersonalDataArtefactsInMrmSql = `
SET LOCAL lock_timeout = '10s';

DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM artefacts WHERE artefact_tech_label = 'digital_assistant' AND artefact_id <> 2683)
       OR EXISTS (SELECT 1 FROM artefacts WHERE artefact_id = 2683 AND artefact_tech_label <> 'digital_assistant') THEN
        RAISE EXCEPTION 'COMMON-148: конфликт ID/tech_label для digital_assistant (ожидается artefact_id = 2683)';
    END IF;
    IF EXISTS (SELECT 1 FROM artefacts WHERE artefact_tech_label = 'personal_data_flg' AND artefact_id <> 2684)
       OR EXISTS (SELECT 1 FROM artefacts WHERE artefact_id = 2684 AND artefact_tech_label <> 'personal_data_flg') THEN
        RAISE EXCEPTION 'COMMON-148: конфликт ID/tech_label для personal_data_flg (ожидается artefact_id = 2684)';
    END IF;
END
$$;

INSERT INTO artefact_x_type (artefact_type_id, artefact_type_desc)
SELECT 6, 'boolean'
 WHERE NOT EXISTS (SELECT 1 FROM artefact_x_type WHERE artefact_type_id = 6);

INSERT INTO artefacts (
    artefact_id,
    artefact_tech_label,
    artefact_label,
    artefact_desc,
    artefact_context,
    is_main_info_flg,
    is_class_flg,
    is_edit_flg,
    artefact_type_id,
    artefact_business_group_id,
    is_multi_fill_flg,
    artefact_parent_id,
    artefact_parent_value,
    artefact_default_value,
    is_default_value_flg,
    artefact_hint,
    artefact_regular_expression
)
SELECT v.artefact_id, v.artefact_tech_label, v.artefact_label, v.artefact_desc,
       -- artefact_context 'ds_lead, ds' — выравнено с миграцией 031 (sumd); ранее NULL
       'ds_lead, ds', '0', '0', '1', v.artefact_type_id, 1, '0',
       NULL, NULL, NULL, '0', NULL, NULL
  FROM (VALUES
        (2683, 'digital_assistant', 'Цифровой помощник', 'Укажите цифровой помощник', 6),
        (2684, 'personal_data_flg', 'Наличие персональных данных по модели', 'Укажите наличие персональных данных по модели', 6)
       ) AS v(artefact_id, artefact_tech_label, artefact_label, artefact_desc, artefact_type_id)
 WHERE NOT EXISTS (
       SELECT 1 FROM artefacts existing
        WHERE existing.artefact_tech_label = v.artefact_tech_label
       );

INSERT INTO artefact_source_roles (artefact_id, role_id, model_source)
SELECT v.artefact_id, v.role_id, v.model_source
  FROM (VALUES
        (2683, 1, 'sum'),
        (2683, 8, 'sum'),
        (2683, 1, 'sum_rm'),
        (2683, 8, 'sum_rm'),
        (2683, 6, 'sum_rm'),
        (2684, 1, 'sum'),
        (2684, 8, 'sum'),
        (2684, 1, 'sum_rm'),
        (2684, 8, 'sum_rm'),
        (2684, 6, 'sum_rm')
       ) AS v(artefact_id, role_id, model_source)
 WHERE NOT EXISTS (
       SELECT 1
         FROM artefact_source_roles existing
        WHERE existing.artefact_id = v.artefact_id
          AND existing.role_id = v.role_id
          AND existing.model_source = v.model_source
       );
`

export { addDigitalAssistantAndPersonalDataArtefactsInMrmSql }
