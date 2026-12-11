// СУРМ: закрыть активное значение у трёх моделей без установки нового.
// СУМ: сменить значение на «Моделирование RnD» у модели faf56a67.
const closeModelIds = [
  '3d3d84f4-a0f8-11ef-b049-8215a604741b',
  '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
  'faf56a67-a403-11f0-85e7-6acaf3e539fd'
]

const sumTargetModelId = 'faf56a67-a403-11f0-85e7-6acaf3e539fd'

// Закрытие активных записей без вставки новых: отсутствующие модели/записи — no-op,
// повторный запуск — UPDATE 0.
export const closeDsStream09122026InMrmSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_realizations_new IN SHARE ROW EXCLUSIVE MODE;

UPDATE artefact_realizations_new
   SET effective_to = CURRENT_TIMESTAMP(0)
 WHERE artefact_id = 2074
   AND effective_to = timestamp '9999-12-31 23:59:59'
   AND model_id IN (${closeModelIds.map((id) => `'${id}'`).join(', ')});
`

export const updateDsStream09122026InSumSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_values IN SHARE MODE;
LOCK TABLE artefact_realizations IN SHARE ROW EXCLUSIVE MODE;

DO $migration$
DECLARE
    target constant text := '${sumTargetModelId}';
    stream constant text := 'Моделирование RnD';
    open_end constant timestamp := timestamp '9999-12-31 23:59:59';
    stream_id artefact_values.artefact_value_id%TYPE;
    changed_at timestamp;
BEGIN
    -- Требуется ровно одно активное значение справочника.
    SELECT CASE WHEN count(*) = 1 THEN min(artefact_value_id) END INTO stream_id
      FROM artefact_values
     WHERE artefact_id = 7 AND artefact_value = stream AND is_active_flg = '1';

    IF stream_id IS NULL THEN
        RAISE EXCEPTION '046: для атрибута 7 требуется ровно одно активное значение «%»', stream;
    END IF;

    -- Защита от создания записи для отсутствующей модели.
    PERFORM 1 FROM models WHERE model_id = target FOR KEY SHARE;
    IF NOT EXISTS (SELECT 1 FROM models WHERE model_id = target) THEN
        RAISE EXCEPTION '046: модель % отсутствует в models', target;
    END IF;

    -- Единственное корректное значение не трогаем (идемпотентность).
    IF (SELECT count(*) = 1 AND bool_and(
            artefact_value_id = stream_id AND artefact_string_value = stream)
          FROM artefact_realizations
         WHERE model_id = target AND artefact_id = 7 AND effective_to = open_end) THEN
        RETURN;
    END IF;

    changed_at := clock_timestamp()::timestamp;

    IF EXISTS (SELECT 1 FROM artefact_realizations
                WHERE model_id = target AND artefact_id = 7
                  AND effective_to = open_end AND effective_from > changed_at) THEN
        RAISE EXCEPTION '046: начало интервала в будущем для модели %', target;
    END IF;

    UPDATE artefact_realizations
       SET effective_to = changed_at
     WHERE model_id = target AND artefact_id = 7 AND effective_to = open_end;

    INSERT INTO artefact_realizations (
        model_id, artefact_id, artefact_value_id, artefact_string_value,
        effective_from, effective_to, creator
    ) VALUES (
        target, 7, stream_id, stream, changed_at, open_end, 'system'
    );
END;
$migration$;
`
