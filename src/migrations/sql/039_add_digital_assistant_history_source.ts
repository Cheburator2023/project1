const addDigitalAssistantHistorySourceSql = `
-- История «Цифровой помощник» и «Наличие персональных данных по модели».
-- Атрибуты появились в 032, после того как 020 уже заполнила матрицу.
-- Модель СУМ читает историю из СУМ, модель СУРМ — из СУРМ.
-- Идемпотентно. BEGIN/COMMIT добавляет StartupSqlMigrationService.

INSERT INTO artefact_history_source (artefact_id, model_source, history_source)
SELECT a.artefact_id, v.model_source, v.history_source
FROM artefacts a
JOIN (
  VALUES
    ('digital_assistant', 'sum', 'sum'),
    ('digital_assistant', 'sum-rm', 'mrm'),
    ('personal_data_flg', 'sum', 'sum'),
    ('personal_data_flg', 'sum-rm', 'mrm')
) AS v(artefact_tech_label, model_source, history_source)
  ON a.artefact_tech_label = v.artefact_tech_label
WHERE NOT EXISTS (
  SELECT 1
  FROM artefact_history_source existing
  WHERE existing.artefact_id = a.artefact_id
    AND existing.model_source = v.model_source
);

DO $$
DECLARE
  ready_count integer;
BEGIN
  SELECT count(*)
    INTO ready_count
  FROM artefact_history_source hs
  JOIN artefacts a ON a.artefact_id = hs.artefact_id
  WHERE (
        a.artefact_tech_label = 'digital_assistant'
        OR a.artefact_tech_label = 'personal_data_flg'
      )
    AND (
        (hs.model_source = 'sum' AND hs.history_source = 'sum')
        OR (hs.model_source = 'sum-rm' AND hs.history_source = 'mrm')
      );

  IF ready_count <> 4 THEN
    RAISE EXCEPTION
      'Expected 4 history rows for digital_assistant and personal_data_flg, got %',
      ready_count;
  END IF;
END
$$;
`

export { addDigitalAssistantHistorySourceSql }
