const restoreDevelopingReportSumHistorySql = `
-- «Отчёт по разработке».
-- Модель СУМ снова читает историю из СУМ.
-- Миграция 040 удаляла эту строку. Модель СУРМ по-прежнему читает только СУРМ.
-- Идемпотентно. BEGIN/COMMIT добавляет StartupSqlMigrationService.

DO $$
DECLARE
  sum_rows integer;
  surm_rows integer;
BEGIN
  UPDATE artefact_history_source AS history_row
     SET history_source = 'sum'
    FROM artefacts AS artefact
   WHERE history_row.artefact_id = artefact.artefact_id
     AND artefact.artefact_tech_label = 'developing_report'
     AND history_row.model_source = 'sum'
     AND history_row.history_source IS DISTINCT FROM 'sum';

  INSERT INTO artefact_history_source (artefact_id, model_source, history_source)
  SELECT artefact.artefact_id, 'sum', 'sum'
  FROM artefacts AS artefact
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND NOT EXISTS (
      SELECT 1
      FROM artefact_history_source AS existing
      WHERE existing.artefact_id = artefact.artefact_id
        AND existing.model_source = 'sum'
    );

  SELECT count(*)
    INTO sum_rows
  FROM artefact_history_source AS history_row
  JOIN artefacts AS artefact ON artefact.artefact_id = history_row.artefact_id
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND history_row.model_source = 'sum'
    AND history_row.history_source = 'sum';

  SELECT count(*)
    INTO surm_rows
  FROM artefact_history_source AS history_row
  JOIN artefacts AS artefact ON artefact.artefact_id = history_row.artefact_id
  WHERE artefact.artefact_tech_label = 'developing_report'
    AND history_row.model_source = 'sum-rm'
    AND history_row.history_source = 'mrm';

  IF sum_rows <> 1 OR surm_rows <> 1 THEN
    RAISE EXCEPTION
      'developing_report history: expected one sum/sum row and one sum-rm/mrm row, got sum % and sum-rm %',
      sum_rows,
      surm_rows;
  END IF;
END
$$;
`

export { restoreDevelopingReportSumHistorySql }
