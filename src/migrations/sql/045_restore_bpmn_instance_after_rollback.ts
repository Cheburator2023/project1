// COMMON-210. В develop существовали две версии 038 с одним ID.
// Новый ID позволяет проверить результат даже после неудачной попытки 038.
export const restoreBpmnInstanceAfterRollbackSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE bpmn_instances IN SHARE ROW EXCLUSIVE MODE;

DO $migration$
DECLARE
    target_model constant text := '509c9cbd-d200-11f1-9810-2667dfe6595f';
    old_id constant text := '08f38b0e-ecaa-11f1-9de7-4afb76ca5d9e';
    new_id constant text := '9b33e506-ecae-11f1-9de7-4afb76ca5d9e';
    transition_at constant timestamp := timestamp '2026-11-30 14:10:09';
    open_end constant timestamp := timestamp '9999-12-31 23:59:59';
    old_row bpmn_instances%ROWTYPE;
    new_row bpmn_instances%ROWTYPE;
BEGIN
    SELECT * INTO old_row FROM bpmn_instances WHERE bpmn_instance_id = old_id;
    IF NOT FOUND OR old_row.model_id IS DISTINCT FROM target_model
       OR old_row.effective_from IS NULL OR old_row.effective_from > transition_at
       OR old_row.effective_to IS NULL OR old_row.effective_to NOT IN (open_end, transition_at)
       OR NOT EXISTS (SELECT 1 FROM models WHERE model_id = target_model) THEN
        RAISE EXCEPTION 'COMMON-210: проверьте модель % и исходный интервал %', target_model, old_id;
    END IF;

    SELECT * INTO new_row FROM bpmn_instances WHERE bpmn_instance_id = new_id;
    IF FOUND THEN
        -- Не открываем процесс повторно, если после исправления он успел завершиться.
        IF old_row.effective_to = transition_at AND new_row.model_id = target_model
           AND new_row.bpmn_key_id = 6 AND new_row.bpmn_parent_id IS NULL
           AND new_row.create_dttm = transition_at AND new_row.effective_from = transition_at
           AND new_row.effective_to >= transition_at THEN
            RETURN;
        END IF;
        RAISE EXCEPTION 'COMMON-210: существующий экземпляр % конфликтует с корректировкой', new_id;
    END IF;

    IF EXISTS (
        SELECT 1 FROM bpmn_instances
         WHERE model_id = target_model AND bpmn_instance_id <> old_id
           AND bpmn_key_id = 6 AND bpmn_parent_id IS NULL
           AND effective_to > transition_at
    ) THEN
        RAISE EXCEPTION 'COMMON-210: у модели % есть другой пересекающийся процесс с ключом 6', target_model;
    END IF;

    UPDATE bpmn_instances SET effective_to = transition_at
     WHERE bpmn_instance_id = old_id AND model_id = target_model AND effective_to = open_end;

    INSERT INTO bpmn_instances (
        bpmn_instance_id, model_id, create_dttm, bpmn_key_id,
        bpmn_parent_id, effective_from, effective_to
    ) VALUES (
        new_id, target_model, transition_at, 6, NULL, transition_at, open_end
    );
END;
$migration$;
`
