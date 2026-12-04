const buildClearModelIntroductionDateSql = (
  realizationsTable: 'artefact_realizations' | 'artefact_realizations_new'
): string => `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE ${realizationsTable} IN SHARE ROW EXCLUSIVE MODE;

DO $$
DECLARE
    target_model_id constant text := 'f5c03c5a-e432-11f1-9810-2667dfe6595f';
    active_until constant timestamp := timestamp '9999-12-31 23:59:59';
    target_artefact_id numeric;
    effective_at timestamp := clock_timestamp()::timestamp;
BEGIN
    SELECT artefact_id INTO STRICT target_artefact_id
      FROM artefacts
     WHERE artefact_tech_label = 'date_of_introduction_into_operation';

    IF NOT EXISTS (
        SELECT 1 FROM ${realizationsTable}
         WHERE model_id = target_model_id AND artefact_id = target_artefact_id
           AND effective_to = active_until
    ) THEN
        RAISE WARNING '041: у модели % нет активной записи даты в ${realizationsTable}, пропуск', target_model_id;
        RETURN;
    END IF;

    -- Если дата заполнена, закрываем все активные версии и сохраняем историю.
    UPDATE ${realizationsTable} realization
       SET effective_to = effective_at
     WHERE realization.model_id = target_model_id
       AND realization.artefact_id = target_artefact_id
       AND realization.effective_to = active_until
       AND EXISTS (
           SELECT 1
             FROM ${realizationsTable} current_value
            WHERE current_value.model_id = target_model_id
              AND current_value.artefact_id = target_artefact_id
              AND current_value.effective_to = active_until
              AND (current_value.artefact_string_value IS NOT NULL
                   OR current_value.artefact_value_id IS NOT NULL)
       );

    IF FOUND THEN
        INSERT INTO ${realizationsTable} (
            artefact_id, model_id, artefact_value_id, artefact_string_value,
            effective_from, effective_to
        ) VALUES (
            target_artefact_id, target_model_id, NULL, NULL,
            effective_at, active_until
        );
    END IF;
END;
$$;
`

export const clearReleaseDate041InSumSql =
  buildClearModelIntroductionDateSql('artefact_realizations')

export const clearReleaseDate041InMrmSql =
  buildClearModelIntroductionDateSql('artefact_realizations_new')
