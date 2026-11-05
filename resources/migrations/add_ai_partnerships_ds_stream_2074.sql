-- СУРМ (Postgres): «AI-модели партнерств» в справочник Стрим-исполнитель (artefact_id = 2074).
-- Старые значения не деактивируем.
--
-- Проверка ДО:
--   SELECT artefact_value_id, artefact_value, artefact_value_label, is_active_flg, sort_order
--   FROM artefact_values WHERE artefact_id = 2074 ORDER BY artefact_value_id;
--
-- Проверка ПОСЛЕ — тот же SELECT.
-- UI: форма модели → «Стрим-исполнитель» (дашборд пока хардкод).

INSERT INTO artefact_values (
  artefact_value_id,
  artefact_id,
  artefact_value,
  artefact_value_label,
  is_active_flg,
  artefact_parent_value_id,
  sort_order
)
SELECT
  (SELECT COALESCE(MAX(artefact_value_id), 0) + 1 FROM artefact_values),
  2074,
  'AI-модели партнерств',
  'AI-модели партнерств',
  '1',
  NULL,
  (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM artefact_values WHERE artefact_id = 2074)
WHERE NOT EXISTS (
  SELECT 1
  FROM artefact_values
  WHERE artefact_id = 2074
    AND artefact_value = 'AI-модели партнерств'
);
