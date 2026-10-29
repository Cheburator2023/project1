// Источник: Таблица корректировок 29102026.xlsx, Лист1, строки 2–3.
// Транзакцией управляет StartupSqlMigrationService.
export const applyModelStateCorrections29102026Sql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE model_recalc_queue IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE model_status_source IN SHARE MODE;
LOCK TABLE model_status_override IN SHARE ROW EXCLUSIVE MODE;

DO $migration$
DECLARE
    target_model constant text := 'a776eda4-710c-11ef-b31b-32eed338898a';
    source_id constant integer := 3258;
    transition_at constant timestamp := TIMESTAMP '2026-10-26 14:43:45';
    open_end constant timestamp := TIMESTAMP '9999-12-31 23:59:59';
    src model_status_source%ROWTYPE;
BEGIN
    SELECT * INTO src FROM model_status_source WHERE id = source_id;
    IF NOT FOUND OR src.model_id IS DISTINCT FROM target_model
       OR src.status IS DISTINCT FROM 'Разработана, не внедрена'
       OR src.effective_to IS DISTINCT FROM open_end
       OR src.effective_from IS NULL OR src.effective_from > transition_at THEN
        RAISE WARNING '029: source % отсутствует или не соответствует ожидаемому активному статусу и интервалу; пара пропущена', source_id;
        RETURN;
    END IF;

    -- Существующую корректировку source не перезаписываем.
    IF EXISTS (
        SELECT 1 FROM model_status_override
         WHERE source_record_id = source_id
           AND (model_id IS DISTINCT FROM target_model
                OR status IS DISTINCT FROM src.status
                OR effective_from IS DISTINCT FROM src.effective_from
                OR effective_to IS DISTINCT FROM transition_at
                OR is_final_override IS DISTINCT FROM false)
    ) OR EXISTS (
        SELECT 1 FROM model_status_override
         WHERE model_id = target_model AND source_record_id IS NULL
           AND (effective_from = transition_at
                OR correction_reason = 'SUM-29102026 / status / row 3')
           AND (status IS DISTINCT FROM 'Внедрена в ПИМ'
                OR effective_from IS DISTINCT FROM transition_at
                OR effective_to IS DISTINCT FROM open_end
                OR is_final_override IS DISTINCT FROM false)
    ) THEN
        RAISE WARNING '029: конфликт с существующей корректировкой статуса модели %; пара пропущена', target_model;
        RETURN;
    END IF;

    INSERT INTO model_status_override (
        model_id, source_record_id, status, effective_from, effective_to,
        correction_reason, is_final_override, author, created_at, updated_at
    )
    SELECT target_model, source_id, src.status, src.effective_from, transition_at,
           'SUM-29102026 / status / row 2', false, current_user,
           current_timestamp(0), current_timestamp(0)
     WHERE NOT EXISTS (
         SELECT 1 FROM model_status_override WHERE source_record_id = source_id
     );

    INSERT INTO model_status_override (
        model_id, source_record_id, status, effective_from, effective_to,
        correction_reason, is_final_override, author, created_at, updated_at
    )
    SELECT target_model, NULL, 'Внедрена в ПИМ', transition_at, open_end,
           'SUM-29102026 / status / row 3', false, current_user,
           current_timestamp(0), current_timestamp(0)
     WHERE NOT EXISTS (
         SELECT 1 FROM model_status_override
          WHERE model_id = target_model AND source_record_id IS NULL
            AND status = 'Внедрена в ПИМ'
            AND effective_from = transition_at AND effective_to = open_end
            AND is_final_override = false
     );

    -- Повторный пересчёт нужен и при уже существующей эквивалентной паре.
    INSERT INTO model_recalc_queue (model_id, updated_at, sources, last_event)
    VALUES (target_model, now(), ARRAY['model_status_override'],
        jsonb_build_object('table', 'model_status_override', 'op', 'UPDATE',
                           'at', now(), 'model_id', target_model))
    ON CONFLICT (model_id) DO UPDATE
       SET updated_at = EXCLUDED.updated_at,
           sources = ARRAY(SELECT DISTINCT unnest(model_recalc_queue.sources || EXCLUDED.sources)),
           last_event = EXCLUDED.last_event,
           attempts = 0, next_attempt_at = NULL, last_error = NULL, last_error_at = NULL;
    PERFORM pg_notify('model_recalc', target_model);
END;
$migration$;
`
