// Исправление пропусков 028: закрываем все активные дубли решения в СУМ-РМ.
// История сохраняется; даты внедрения и БД СУМ не затрагиваются.
export const repairDuplicateImplementationDecisions02112026InMrmSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_realizations_new IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE artefacts, artefact_values IN SHARE MODE;

CREATE TEMP TABLE implementation_decision_targets (
    model_id varchar(4000) PRIMARY KEY
) ON COMMIT DROP;

INSERT INTO implementation_decision_targets (model_id) VALUES
    ('96781c53-aeed-11ee-9a6d-0a58010403cb'),
    ('3fca5c73-aeee-11ee-9a6d-0a58010403cb'),
    ('d61517ec-aeee-11ee-9a6d-0a58010403cb'),
    ('4a0a84c1-d0c2-11ee-a34a-0a580107025e'),
    ('5bfb8b38-953d-11ef-b049-8215a604741b');

DO $repair$
DECLARE
    decision_artefact integer;
    target_value_id numeric;
    target_value text;
    matches integer;
    effective_at timestamp := current_timestamp(0);
BEGIN
    SELECT count(*), min(artefact_id)
      INTO matches, decision_artefact
      FROM artefacts
     WHERE artefact_tech_label = 'solution_to_implement_model';
    IF matches <> 1 THEN
        RAISE EXCEPTION '030: ожидался один solution_to_implement_model, найдено %', matches;
    END IF;

    SELECT count(*), min(artefact_value_id), min(artefact_value)
      INTO matches, target_value_id, target_value
      FROM artefact_values
     WHERE artefact_id = decision_artefact
       AND artefact_value ILIKE '%не внедряется%'
       AND is_active_flg = '1';
    IF matches <> 1 THEN
        RAISE EXCEPTION '030: ожидалось одно активное значение Не внедряется, найдено %', matches;
    END IF;

    -- Количество и прежние значения активных реализаций не ограничиваем.
    UPDATE artefact_realizations_new realization
       SET effective_to = effective_at
      FROM implementation_decision_targets target
     WHERE realization.model_id = target.model_id
       AND realization.artefact_id = decision_artefact
       AND realization.effective_to = timestamp '9999-12-31 23:59:59';

    INSERT INTO artefact_realizations_new (
        artefact_id, model_id, artefact_value_id, artefact_string_value,
        artefact_custom_type, effective_from, effective_to
    )
    SELECT decision_artefact, model_id, target_value_id, target_value,
           'solution_to_implement_model', effective_at,
           timestamp '9999-12-31 23:59:59'
      FROM implementation_decision_targets;
END;
$repair$;
`
