// Источник: Таблица корректировок 2007_Рекалибровки СУРМ.xlsx, Лист1.
const recalibrationStatuses = [
  ['0afad54f-59b8-4e29-a87a-deb27bc93fd4', 'Архив'],
  ['0f7eae29-8d9d-4835-b1f3-09bb548e90ee', 'Ошибка заведения'],
  ['12b83a5c-cd43-4ec1-94fa-791d6f054b61', 'Ошибка заведения'],
  ['144c62e5-9d2d-4ef4-88e6-ea58d3efdbe3', 'Архив'],
  ['1f4a723c-0369-48e1-a8fa-8db409a27df8', 'Ошибка заведения'],
  ['21a16a4a-dbf4-4151-9293-bcfdb4519d9f', 'Архив'],
  ['2a8710f7-5fc7-4af5-986b-f30c0db12b6d', 'Архив'],
  ['384992fa-d192-4547-9fef-226cec3f40fe', 'Архив'],
  ['456ebada-8c35-4c63-a8c9-1121f0b3144b', 'Архив'],
  ['5c089bf4-a85e-4682-a5e9-5584e640fb85', 'Ошибка заведения'],
  ['6900753f-9fcb-467c-9539-396d1c9ab7d8', 'Архив'],
  ['86af3407-6a01-4fc9-81de-47d307d1751e', 'Архив'],
  ['875a4307-2487-4e8c-9b59-fccf44652aea', 'Архив'],
  ['960f5f2b-e78f-4e5d-b9d6-ec3d4852e721', 'Архив'],
  ['a9c71c2d-7d1c-4112-a077-9be9fa1a5cb4', 'Ошибка заведения'],
  ['b95398e2-67ae-4d71-9e94-3b305d12e203', 'Архив'],
  ['bb3c2b46-4f2b-4c75-be72-4858a88cafa6', 'Архив'],
  ['c229412d-c168-42c1-9924-899709433232', 'Архив'],
  ['c4100721-6c60-4d14-be0c-764c6f6ce4b5', 'Архив'],
  ['cbfbe84b-5859-486b-8c44-b2b7c8f208a5', 'Архив'],
  ['cfbf691b-b9a3-44a1-8556-f29233d9d5a2', 'Архив'],
  ['cffc1186-4eb2-4cd9-b5c2-9f612efb498d', 'Ошибка заведения'],
  ['d6facff4-0556-44a5-914a-b64d8ab0bf88', 'Архив'],
  ['edd12552-3b32-4e9f-a0fc-d88aecaab445', 'Ошибка заведения'],
  ['eebae720-5011-4479-a36f-5cb9ea8e4953', 'Архив'],
  ['ef54d0ee-542f-45ce-8b3f-97457558155c', 'Ошибка заведения'],
  ['f09656fa-72f5-43a2-b7f8-02de341f986e', 'Архив'],
  ['f3aaccc5-6f3d-4d97-88e8-38c2a2349c6d', 'Архив'],
  ['f97fbe66-421e-4d60-a061-eb73a0407d7e', 'Ошибка заведения']
] as const

export const recalibrationModelMetadataInput = {
  sql: `
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
        'model_id', m.model_id,
        'model_name', CASE WHEN name.active_count = 1 THEN name.model_name END,
        'model_version', m.model_version,
        'create_date', to_char(m.create_date, 'YYYY-MM-DD HH24:MI:SS.US')
    )), '[]'::jsonb)::text AS payload
    FROM models_new m
    LEFT JOIN LATERAL (
        SELECT count(*) AS active_count, min(r.artefact_string_value) AS model_name
        FROM artefact_realizations_new r
        JOIN artefacts a ON a.artefact_id = r.artefact_id
        WHERE r.model_id = m.model_id
          AND a.artefact_tech_label = 'model_name_dadm'
          AND r.effective_to = timestamp '9999-12-31 23:59:59'
    ) name ON true
    WHERE m.model_id = ANY($1::varchar[])
  `,
  values: [recalibrationStatuses.map(([modelId]) => modelId)]
}

export const seedRecalibrationModelStatusesInSumSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE model_recalc_queue IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE model_status_source IN SHARE MODE;
LOCK TABLE model_status_override IN SHARE ROW EXCLUSIVE MODE;

CREATE TEMP TABLE recalibration_status_targets (
    model_id varchar(4000) PRIMARY KEY,
    status text NOT NULL
) ON COMMIT DROP;

INSERT INTO recalibration_status_targets (model_id, status) VALUES
${recalibrationStatuses.map(([modelId, status]) => `    ('${modelId}', '${status}')`).join(',\n')};

-- Типы совпадают с models СУМ; несовместимые исходные карточки пропускаем.
CREATE TEMP TABLE recalibration_model_metadata ON COMMIT DROP AS
SELECT model_id, model_name, model_version, create_date FROM models WITH NO DATA;

DO $metadata$
DECLARE
    target record;
    payload jsonb;
    metadata models%ROWTYPE;
BEGIN
    FOR target IN SELECT model_id FROM recalibration_status_targets ORDER BY model_id LOOP
        SELECT value INTO payload
          FROM jsonb_array_elements(current_setting('mrms_migration.mrm_input')::jsonb)
         WHERE value->>'model_id' = target.model_id;
        IF NOT FOUND OR NULLIF(btrim(payload->>'model_name'), '') IS NULL THEN
            RAISE WARNING '031: в СУМ-РМ нет карточки или однозначного активного model_name_dadm модели %; модель пропущена', target.model_id;
            DELETE FROM recalibration_status_targets WHERE model_id = target.model_id;
            CONTINUE;
        END IF;
        BEGIN
            SELECT * INTO metadata FROM jsonb_populate_record(NULL::models, payload);
            INSERT INTO recalibration_model_metadata
                (model_id, model_name, model_version, create_date)
            VALUES (metadata.model_id, metadata.model_name, metadata.model_version, metadata.create_date);
        EXCEPTION WHEN data_exception THEN
            RAISE WARNING '031: несовместимые метаданные модели %: %; модель пропущена', target.model_id, SQLERRM;
            DELETE FROM recalibration_status_targets WHERE model_id = target.model_id;
        END;
    END LOOP;
END;
$metadata$;

INSERT INTO models (
    model_id, model_name, model_desc, root_model_id, model_version,
    create_date, general_model_id, deployment_id, models_is_active_flg
)
SELECT target.model_id, metadata.model_name,
       'mrms_recalibration_state', nextval('models_seq'), metadata.model_version,
       metadata.create_date, target.model_id,
       (SELECT max(deployment_id) FROM deployments), '0'
  FROM recalibration_status_targets target
  JOIN recalibration_model_metadata metadata USING (model_id)
 WHERE NOT EXISTS (SELECT 1 FROM models m WHERE m.model_id = target.model_id)
ON CONFLICT (model_id) DO NOTHING;

DO $recalibration$
DECLARE
    conflict_model text;
BEGIN
    SELECT m.model_id INTO conflict_model
      FROM models m JOIN recalibration_status_targets target USING (model_id)
     WHERE m.model_desc IS DISTINCT FROM 'mrms_recalibration_state'
        OR m.bpmn_instance_id IS NOT NULL
        OR EXISTS (SELECT 1 FROM bpmn_instances b WHERE b.model_id = m.model_id)
     LIMIT 1;
    IF FOUND THEN
        RAISE EXCEPTION '031: модель % уже существует в СУМ вне служебного набора рекалибровок', conflict_model;
    END IF;

    SELECT target.model_id INTO conflict_model
      FROM recalibration_status_targets target
     WHERE EXISTS (
         SELECT 1 FROM model_status_source s
          WHERE s.model_id = target.model_id
            AND s.effective_to = timestamp '9999-12-31 23:59:59'
     ) OR EXISTS (
         SELECT 1 FROM model_status_override o
          WHERE o.model_id = target.model_id
            AND o.effective_to = timestamp '9999-12-31 23:59:59'
          GROUP BY o.model_id
         HAVING count(*) > 1 OR bool_or(
             o.source_record_id IS NOT NULL OR o.status IS DISTINCT FROM target.status
             OR o.effective_from IS DISTINCT FROM timestamp '2024-12-09 18:00:00'
         )
     )
     LIMIT 1;
    IF FOUND THEN
        RAISE EXCEPTION '031: конфликт открытых статусов модели %', conflict_model;
    END IF;
END;
$recalibration$;

-- Сохраняем root_model_id у уже существующих служебных записей.
UPDATE models m
   SET model_name = metadata.model_name,
       model_version = metadata.model_version,
       create_date = metadata.create_date
  FROM recalibration_model_metadata metadata
  JOIN recalibration_status_targets target USING (model_id)
 WHERE m.model_id = target.model_id
   AND m.model_desc = 'mrms_recalibration_state'
   AND (m.model_name, m.model_version, m.create_date)
       IS DISTINCT FROM (metadata.model_name, metadata.model_version, metadata.create_date);

INSERT INTO model_status_override (
    model_id, source_record_id, status, effective_from, effective_to,
    correction_reason, is_final_override, author, created_at, updated_at
)
SELECT target.model_id, NULL, target.status, timestamp '2024-12-09 18:00:00',
       timestamp '9999-12-31 23:59:59', 'Рекалибровка в СУРМ', false,
       current_user, current_timestamp(0), current_timestamp(0)
  FROM recalibration_status_targets target
 WHERE NOT EXISTS (
     SELECT 1 FROM model_status_override o
      WHERE o.model_id = target.model_id
        AND o.effective_to = timestamp '9999-12-31 23:59:59'
 );

-- Триггер ставит новые записи в очередь; снимаем лимит старых попыток у целей.
UPDATE model_recalc_queue q
   SET attempts = 0, next_attempt_at = NULL, last_error = NULL, last_error_at = NULL
  FROM recalibration_status_targets target
 WHERE q.model_id = target.model_id;
`
