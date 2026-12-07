// СУМ: файл из analize_text_about_developing (44) копируется в пустой developing_report (249).
// effective_from берётся у записи 44, а не ставится временем запуска скрипта.
const backfillDevelopingReportFromAnalizeTextInSumSql: string = `
SET LOCAL lock_timeout = '10s';
LOCK TABLE artefact_realizations IN SHARE ROW EXCLUSIVE MODE;

UPDATE artefact_realizations AS report
   SET effective_to = current_timestamp(0)
 WHERE report.artefact_id = 249
   AND report.effective_to = timestamp '9999-12-31 23:59:59'
   AND (
        report.artefact_string_value IS NULL
        OR btrim(report.artefact_string_value) = ''
        OR lower(btrim(report.artefact_string_value)) = 'отсутствует'
   )
   AND EXISTS (
        SELECT 1
          FROM artefact_realizations AS source
         WHERE source.model_id = report.model_id
           AND source.artefact_id = 44
           AND source.effective_to = timestamp '9999-12-31 23:59:59'
           AND source.artefact_string_value IS NOT NULL
           AND btrim(source.artefact_string_value) <> ''
           AND lower(btrim(source.artefact_string_value)) <> 'отсутствует'
   );

INSERT INTO artefact_realizations (
    model_id,
    artefact_id,
    artefact_value_id,
    artefact_string_value,
    artefact_original_value,
    creator,
    effective_from
)
SELECT
    source.model_id,
    249,
    source.artefact_value_id,
    source.artefact_string_value,
    source.artefact_original_value,
    source.creator,
    source.effective_from
  FROM (
      SELECT DISTINCT ON (model_id)
             model_id,
             artefact_value_id,
             artefact_string_value,
             artefact_original_value,
             creator,
             effective_from
        FROM artefact_realizations
       WHERE artefact_id = 44
         AND effective_to = timestamp '9999-12-31 23:59:59'
         AND artefact_string_value IS NOT NULL
         AND btrim(artefact_string_value) <> ''
         AND lower(btrim(artefact_string_value)) <> 'отсутствует'
       ORDER BY model_id, effective_from DESC
  ) AS source
 WHERE NOT EXISTS (
      SELECT 1
        FROM artefact_realizations AS report
       WHERE report.model_id = source.model_id
         AND report.artefact_id = 249
         AND report.effective_to = timestamp '9999-12-31 23:59:59'
         AND report.artefact_string_value IS NOT NULL
         AND btrim(report.artefact_string_value) <> ''
         AND lower(btrim(report.artefact_string_value)) <> 'отсутствует'
 );
`

export { backfillDevelopingReportFromAnalizeTextInSumSql }
