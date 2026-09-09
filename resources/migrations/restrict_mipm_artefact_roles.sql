-- =============================================================================
-- PRJ-COMMON-26, задача №3: сокращение полномочий Бизнес-партнера в СУРМ.
-- Снимаем право редактирования атрибутов карточки модели у ролей
-- mipm / mipm_lead через матрицу artefact_source_roles (allow-list:
-- нет строки -> редактирование недоступно).
--
-- Порядок:
--   1) добавляем роль mipm_lead (если отсутствует);
--   2) зеркалируем текущие права mipm на mipm_lead (единая стартовая точка);
--   3) удаляем строки матрицы по ограничиваемым атрибутам у mipm и mipm_lead.
--
-- Идемпотентно; выполняется в одной транзакции.
-- Запуск: psql ... -v ON_ERROR_STOP=1 -f restrict_mipm_artefact_roles.sql
-- =============================================================================

\set ON_ERROR_STOP on

BEGIN;

-- 1) Роль mipm_lead (если отсутствует)
INSERT INTO roles (role_name)
SELECT 'mipm_lead'
WHERE NOT EXISTS (
  SELECT 1 FROM roles WHERE role_name = 'mipm_lead'
);

-- 2) Зеркалируем ТЕКУЩИЕ права mipm на mipm_lead (до ограничений)
INSERT INTO artefact_source_roles (artefact_id, model_source, role_id)
SELECT asr.artefact_id, asr.model_source, ml.role_id
FROM artefact_source_roles asr
JOIN roles r  ON r.role_id = asr.role_id AND r.role_name = 'mipm'
JOIN roles ml ON ml.role_name = 'mipm_lead'
WHERE NOT EXISTS (
  SELECT 1 FROM artefact_source_roles x
  WHERE x.artefact_id  = asr.artefact_id
    AND x.model_source = asr.model_source
    AND x.role_id      = ml.role_id
);

-- 3) Снять права редактирования с mipm И mipm_lead на перечисленные артефакты
DELETE FROM artefact_source_roles AS asr
USING artefacts AS a, roles AS r
WHERE asr.artefact_id = a.artefact_id
  AND asr.role_id = r.role_id
  AND r.role_name IN ('mipm', 'mipm_lead')
  AND a.artefact_tech_label IN (
      'model_desc','model_algorithm','product_name','developing_model_reason',
      'model_type','active_model','solution_to_implement_model','model_epic_12',
      'model_epic_12_date','rfd','implementation_segment','significance_validity',
      'group_company','responsible_for_significance_validity'
  );

-- Контрольный вывод (для проверки результата)
SELECT r.role_name, asr.model_source, a.artefact_tech_label, a.artefact_label
FROM artefact_source_roles asr
JOIN roles r     ON r.role_id = asr.role_id
JOIN artefacts a ON a.artefact_id = asr.artefact_id
WHERE r.role_name IN ('mipm', 'mipm_lead')
ORDER BY r.role_name, asr.model_source, a.artefact_label;

COMMIT;