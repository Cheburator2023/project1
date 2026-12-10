// Таблица корректировок 05112026. ID статуса 4998 взят с листа «Допинф».
// Вставка корректировки ставит модель в очередь штатным триггером.
const closeIntervals = (entity: 'stage' | 'status', plan: string) => `
DO $correction$
DECLARE
    target record;
    src model_${entity}_source%ROWTYPE;
    existing model_${entity}_override%ROWTYPE;
    close_at constant timestamp := timestamp '2026-11-05 18:00:00';
    inserted_count integer := 0;
    matching_count integer := 0;
    skipped_count integer := 0;
BEGIN
    FOR target IN
        SELECT * FROM (VALUES
${plan}
        ) AS plan(excel_row, source_id, model_id, expected_value, expected_from)
    LOOP
        SELECT * INTO src FROM model_${entity}_source WHERE id = target.source_id;
        IF NOT FOUND OR src.model_id IS DISTINCT FROM target.model_id
           OR src.${entity} IS DISTINCT FROM target.expected_value
           OR date_trunc('milliseconds', src.effective_from) IS DISTINCT FROM target.expected_from
           OR src.effective_to IS DISTINCT FROM timestamp '9999-12-31 23:59:59'
           OR NOT EXISTS (SELECT 1 FROM models WHERE model_id = target.model_id) THEN
            RAISE WARNING '040 ${entity}, строка %, модель %, source %: нет ожидаемой открытой записи или модели, пропуск',
                target.excel_row, target.model_id, target.source_id;
            skipped_count := skipped_count + 1;
            CONTINUE;
        END IF;

        SELECT * INTO existing FROM model_${entity}_override WHERE source_record_id = src.id;
        IF FOUND THEN
            IF existing.model_id = src.model_id AND existing.${entity} = src.${entity}
               AND existing.effective_from = src.effective_from AND existing.effective_to = close_at
               AND NOT existing.is_final_override THEN
                matching_count := matching_count + 1;
            ELSE
                RAISE WARNING '040 ${entity}, строка %, модель %, source %: конфликт с корректировкой %, пропуск',
                    target.excel_row, target.model_id, src.id, existing.id;
                skipped_count := skipped_count + 1;
            END IF;
            CONTINUE;
        END IF;

        INSERT INTO model_${entity}_override (
            model_id, source_record_id, ${entity}, effective_from, effective_to,
            correction_reason, is_final_override, author, created_at, updated_at
        ) VALUES (
            src.model_id, src.id, src.${entity}, src.effective_from, close_at,
            'SUM-05112026 / ${entity} / row ' || target.excel_row,
            false, current_user, current_timestamp(0), current_timestamp(0)
        );
        inserted_count := inserted_count + 1;
    END LOOP;
    RAISE NOTICE '040 ${entity}: добавлено %, уже применено %, пропущено %',
        inserted_count, matching_count, skipped_count;
END;
$correction$;
`

export const applyModelStateCorrections05112026Sql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE model_stage_source, model_status_source IN SHARE MODE;
LOCK TABLE model_stage_override, model_status_override IN SHARE ROW EXCLUSIVE MODE;

${closeIntervals(
  'stage',
  `
    (2, 217, '16ade23a-5641-11ec-80d2-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-10-01 17:19:57.000'),
    (3, 215, '2968fdc2-48ae-11ee-9d0f-0a5801010611', 'Вывод модели из эксплуатации', timestamp '2025-10-01 17:19:57.000'),
    (4, 802, '2ac4a77f-211a-11ec-80d2-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-11-11 13:40:26.000'),
    (5, 278, '32695890-fb42-11eb-b149-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-10-08 17:20:01.000'),
    (6, 183, '37135227-72db-11ec-80d2-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-09-26 09:54:58.000'),
    (7, 216, '3cc2b9a1-5641-11ec-80d2-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-10-01 17:19:57.000'),
    (8, 342, '4d33139a-c68f-11ee-a34a-0a580107025e', 'Вывод модели из эксплуатации', timestamp '2025-10-14 13:20:48.000'),
    (9, 803, '5bdcafb0-108f-11ec-b149-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-11-11 13:40:26.000'),
    (10, 804, '82dfbc5d-2a04-11ed-b6c0-0a58010205b6', 'Вывод модели из эксплуатации', timestamp '2025-11-11 13:40:26.000'),
    (11, 185, '9442d887-67ab-11ec-80d2-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-09-26 09:55:22.000'),
    (12, 343, '9a6c561b-c692-11ee-a34a-0a580107025e', 'Вывод модели из эксплуатации', timestamp '2025-10-14 13:20:48.000'),
    (13, 805, '9f42efc7-108d-11ec-b149-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-11-11 13:40:26.000'),
    (14, 806, 'd797659f-10ae-11ec-b149-0242ac11000d', 'Вывод модели из эксплуатации', timestamp '2025-11-11 13:40:26.000')`
)}
${closeIntervals(
  'status',
  `
    (2, 4998, '6424ec88-bc20-11ed-a9f8-0a5801050287', 'Разработана, в процессе внедрения', timestamp '2025-04-04 11:39:02.767')`
)}
`
