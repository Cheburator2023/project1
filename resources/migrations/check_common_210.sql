-- СУМ. Проверка до и после автоматической миграции 045.
-- Старая запись должна завершиться 30.11.2026 в 14:10:09.
-- Новая начинается в тот же момент, ключ 6, без родительского процесса.
SELECT bpmn_instance_id, model_id, create_dttm, bpmn_key_id, bpmn_parent_id,
       effective_from, effective_to
FROM bpmn_instances
WHERE bpmn_instance_id IN (
    '08f38b0e-ecaa-11f1-9de7-4afb76ca5d9e',
    '9b33e506-ecae-11f1-9de7-4afb76ca5d9e'
) OR (
    model_id = '509c9cbd-d200-11f1-9810-2667dfe6595f'
    AND bpmn_key_id = 6 AND bpmn_parent_id IS NULL
    AND effective_to > timestamp '2026-11-30 14:10:09'
)
ORDER BY effective_from;

SELECT migration_id, status, finished_at
FROM mrms_startup_migrations
WHERE migration_id IN (
    '038_correct_bpmn_instances_02122026',
    '045_restore_bpmn_instance_after_rollback'
);
