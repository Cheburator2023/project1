const addDigitalAssistantAndPersonalDataToDadmTemplateSql = `
UPDATE templates_new
SET template_value = (
    CASE
        WHEN template_value::jsonb ? 'columnState' THEN
            jsonb_set(
                template_value::jsonb,
                '{columnState}',
                (template_value::jsonb -> 'columnState')
                    || '[{"colId": "digital_assistant", "hide": false},
                        {"colId": "personal_data_flg", "hide": false}]'::jsonb
            )
        ELSE
            template_value::jsonb
                || jsonb_build_object(
                       'digital_assistant', '[]'::jsonb,
                       'personal_data_flg', '[]'::jsonb
                   )
    END
)::json
WHERE template_name = 'Реестр моделей ДАДМ'
  AND template_value IS NOT NULL
  AND jsonb_typeof(template_value::jsonb) = 'object'
  AND CASE
        -- новый формат (columnState): колонки добавляем, если НЕ оба colId уже присутствуют
        WHEN template_value::jsonb ? 'columnState' THEN
          jsonb_typeof(template_value::jsonb -> 'columnState') = 'array'
          AND (
            SELECT count(DISTINCT el ->> 'colId')
            FROM jsonb_array_elements(template_value::jsonb -> 'columnState') el
            WHERE el ->> 'colId' IN ('digital_assistant', 'personal_data_flg')
          ) < 2
        -- legacy-формат: ключи добавляем, если НЕ оба уже присутствуют
        ELSE
          NOT (
            template_value::jsonb ? 'digital_assistant'
            AND template_value::jsonb ? 'personal_data_flg'
          )
      END;
`

export { addDigitalAssistantAndPersonalDataToDadmTemplateSql }
