// COMMON-212. Один список для обеих БД. Транзакцию ведёт StartupSqlMigrationService.
const modelIds = [
  '15cb0169-bd8d-11f1-98c1-8aae75d98f65',
  '2a865947-bf2c-11f1-98c1-8aae75d98f65',
  '3d3d84f4-a0f8-11ef-b049-8215a604741b',
  '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
  '74acb74f-be60-11f1-98c1-8aae75d98f65',
  '752310e5-c151-11f1-98c1-8aae75d98f65',
  'c9d87e16-bd8e-11f1-98c1-8aae75d98f65',
  '46ea5d4c-c07f-11f1-98c1-8aae75d98f65',
  '47e75fea-ada9-11f1-9e82-da046c0c52d0',
  '7e51637a-c155-11f1-98c1-8aae75d98f65',
  '86439315-bcd4-11f1-98c1-8aae75d98f65',
  '895c2dd0-d9ba-11f1-9810-2667dfe6595f',
  '94bc2abd-bf29-11f1-98c1-8aae75d98f65',
  '9b4d42fe-c07e-11f1-98c1-8aae75d98f65',
  'a713ba26-d6ad-11f1-9810-2667dfe6595f',
  'ac18b38f-be5a-11f1-98c1-8aae75d98f65',
  'babb53c4-a2f2-11f1-9e82-da046c0c52d0'
]

const updateStream = (
  models: 'models' | 'models_new',
  realizations: 'artefact_realizations' | 'artefact_realizations_new',
  artefactId: 7 | 2074
) => `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_values IN SHARE MODE;
LOCK TABLE ${realizations} IN SHARE ROW EXCLUSIVE MODE;

DO $migration$
DECLARE
    targets constant text[] := ARRAY[${modelIds.map((id) => `'${id}'`).join(', ')}];
    stream constant text := 'AI-модели партнерств';
    open_end constant timestamp := timestamp '9999-12-31 23:59:59';
    stream_id artefact_values.artefact_value_id%TYPE;
    missing text;
    target text;
    changed_at timestamp;
BEGIN
    -- Проверяем весь набор до закрытия истории. Ошибка откатывает изменения этой БД.
    SELECT CASE WHEN count(*) = 1 THEN min(artefact_value_id) END INTO stream_id
      FROM artefact_values
     WHERE artefact_id = ${artefactId} AND artefact_value = stream AND is_active_flg = '1';

    IF stream_id IS NULL THEN
        RAISE EXCEPTION '044: для атрибута ${artefactId} требуется ровно одно активное значение «%»', stream;
    END IF;

    PERFORM 1 FROM ${models} WHERE model_id = ANY(targets) FOR KEY SHARE;
    SELECT string_agg(id, ', ' ORDER BY id) INTO missing
      FROM unnest(targets) AS t(id)
     WHERE NOT EXISTS (SELECT 1 FROM ${models} m WHERE m.model_id = t.id);
    IF missing IS NOT NULL THEN
        RAISE EXCEPTION '044: в ${models} отсутствуют модели: %', missing;
    END IF;

    changed_at := clock_timestamp()::timestamp;
    FOREACH target IN ARRAY targets LOOP
        -- Единственное корректное значение сохраняем вместе с автором и датой.
        IF (SELECT count(*) = 1 AND bool_and(
                artefact_value_id = stream_id AND artefact_string_value = stream)
              FROM ${realizations}
             WHERE model_id = target AND artefact_id = ${artefactId} AND effective_to = open_end) THEN
            CONTINUE;
        END IF;

        IF EXISTS (SELECT 1 FROM ${realizations}
                    WHERE model_id = target AND artefact_id = ${artefactId}
                      AND effective_to = open_end AND effective_from > changed_at) THEN
            RAISE EXCEPTION '044: начало интервала в будущем для модели %', target;
        END IF;

        UPDATE ${realizations}
           SET effective_to = changed_at
         WHERE model_id = target AND artefact_id = ${artefactId} AND effective_to = open_end;

        INSERT INTO ${realizations} (
            model_id, artefact_id, artefact_value_id, artefact_string_value,
            effective_from, effective_to, creator
        ) VALUES (
            target, ${artefactId}, stream_id, stream, changed_at, open_end, 'system'
        );
    END LOOP;
END;
$migration$;
`

export const updateStreamInSumSql = updateStream(
  'models',
  'artefact_realizations',
  7
)
export const updateStreamInMrmSql = updateStream(
  'models_new',
  'artefact_realizations_new',
  2074
)
