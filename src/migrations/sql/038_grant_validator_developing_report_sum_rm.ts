const grantValidatorDevelopingReportSumRmSql = `
-- Валидатор получает право редактировать «Отчет по разработке» у моделей СУРМ.
-- В artefact_source_roles это уже есть у business_customer и validator_lead
-- только для model_source = sum_rm. Для модели СУМ строка не добавляется.
-- Идемпотентно. BEGIN/COMMIT добавляет StartupSqlMigrationService.

INSERT INTO roles (role_name)
SELECT 'validator'
WHERE NOT EXISTS (
  SELECT 1 FROM roles WHERE role_name = 'validator'
);

INSERT INTO artefact_source_roles (artefact_id, model_source, role_id)
SELECT
  a.artefact_id,
  'sum_rm',
  r.role_id
FROM artefacts a
JOIN roles r ON r.role_name = 'validator'
WHERE a.artefact_tech_label = 'developing_report'
  AND NOT EXISTS (
    SELECT 1
    FROM artefact_source_roles asr
    WHERE asr.artefact_id = a.artefact_id
      AND asr.model_source = 'sum_rm'
      AND asr.role_id = r.role_id
  );
`

export { grantValidatorDevelopingReportSumRmSql }
