const developingReportHistorySourceSql = `
-- «Отчёт по разработке».
-- Модель СУРМ читает историю только из СУРМ.
-- У модели СУМ истории нет: строка матрицы удаляется, пустой history_source
-- ограничение таблицы не разрешает. Нет строки — история атрибута пустая.
-- Идемпотентно. BEGIN/COMMIT добавляет StartupSqlMigrationService.

DO $$
DECLARE
  sum_rows integer;
  surm_rows integer;
BEGIN
  DELETE FROM artefact_history_source AS history_row
  USING artefacts AS artefact
  WHERE history_row.artefact_id = artefact.artefact_id
    AND artefact.artefact_tech_label = 'developing_report'
    AND history_row.model_source = 'sum';

  UPDATE artefact_history_source AS history_row
     SET history_source = 'mrm'
    FROM artefacts AS artefact
   WHERE history_row.artefact_id = artefact.artefact_id
     AND artefact.artefact_tech_label = 'developing_report'
     AND history_row.model_source = 'sum-rm';

  INSERT INTO artefact_history_source (artefact_id, model_source, history_source)
  SELECT artefact.artefact_id, 'sum-rm', 'mrm'
  FROM artefacts AS artefact
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND NOT EXISTS (
      SELECT 1
      FROM artefact_history_source AS existing
      WHERE existing.artefact_id = artefact.artefact_id
        AND existing.model_source = 'sum-rm'
    );

  SELECT count(*)
    INTO sum_rows
  FROM artefact_history_source AS history_row
  JOIN artefacts AS artefact ON artefact.artefact_id = history_row.artefact_id
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND history_row.model_source = 'sum';

  SELECT count(*)
    INTO surm_rows
  FROM artefact_history_source AS history_row
  JOIN artefacts AS artefact ON artefact.artefact_id = history_row.artefact_id
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND history_row.model_source = 'sum-rm'
    AND history_row.history_source = 'mrm';

  IF sum_rows <> 0 OR surm_rows <> 1 THEN
    RAISE EXCEPTION
      'developing_report history: expected no sum row and one sum-rm/mrm row, got sum % and sum-rm %',
      sum_rows,
      surm_rows;
  END IF;
END
$$;
`

export { developingReportHistorySourceSql }
