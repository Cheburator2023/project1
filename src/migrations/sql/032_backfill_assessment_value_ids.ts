// COMMON-180: restore dictionary references for current assessment values.
// Existing text, intervals, creators and closed history are preserved.
// StartupSqlMigrationService supplies the transaction and execution ledger.
export const backfillAssessmentValueIdsInMrmSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_realizations_new IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE artefacts, artefact_values IN SHARE MODE;

DO $backfill$
DECLARE
    artefact_count integer;
    distinct_labels integer;
    updated_count integer;
    unresolved_count integer;
BEGIN
    SELECT count(*), count(DISTINCT artefact_tech_label) FILTER (WHERE artefact_type_id = 3)
      INTO artefact_count, distinct_labels
      FROM artefacts
     WHERE artefact_tech_label IN ('materiality_rate', 'impact_coverage');

    IF artefact_count <> 2 OR distinct_labels <> 2 THEN
        RAISE EXCEPTION '032: expected one dropdown for each assessment artefact; found % rows and % labels',
            artefact_count, distinct_labels;
    END IF;

    WITH dictionary AS (
        SELECT value.artefact_id,
               lower(btrim(value.artefact_value)) AS normalized_value,
               min(value.artefact_value_id) AS artefact_value_id
          FROM artefact_values value
          JOIN artefacts artefact USING (artefact_id)
         WHERE artefact.artefact_tech_label IN ('materiality_rate', 'impact_coverage')
           AND value.is_active_flg = '1'
           AND nullif(btrim(value.artefact_value), '') IS NOT NULL
         GROUP BY value.artefact_id, lower(btrim(value.artefact_value))
        HAVING count(*) = 1
    )
    UPDATE artefact_realizations_new realization
       SET artefact_value_id = dictionary.artefact_value_id
      FROM dictionary
     WHERE realization.artefact_id = dictionary.artefact_id
       AND realization.artefact_value_id IS NULL
       AND realization.effective_to = timestamp '9999-12-31 23:59:59'
       AND nullif(btrim(realization.artefact_string_value), '') IS NOT NULL
       AND lower(btrim(realization.artefact_string_value)) = dictionary.normalized_value;

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    SELECT count(*) INTO unresolved_count
      FROM artefact_realizations_new realization
      JOIN artefacts artefact USING (artefact_id)
     WHERE artefact.artefact_tech_label IN ('materiality_rate', 'impact_coverage')
       AND realization.effective_to = timestamp '9999-12-31 23:59:59'
       AND realization.artefact_value_id IS NULL
       AND nullif(btrim(realization.artefact_string_value), '') IS NOT NULL;

    RAISE NOTICE '032: backfilled % assessment references; % nonempty references remain unmatched or ambiguous',
        updated_count, unresolved_count;
END;
$backfill$;
`
