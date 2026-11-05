const addAiPartnershipsDsStreamInMrmSql: string = `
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
`

// На sumd нет колонки sort_order — не указываем.
const addAiPartnershipsDsStreamInSumSql: string = `
INSERT INTO artefact_values (
  artefact_value_id,
  artefact_id,
  artefact_value,
  artefact_value_label,
  is_active_flg,
  artefact_parent_value_id
)
SELECT
  (SELECT COALESCE(MAX(artefact_value_id), 0) + 1 FROM artefact_values),
  7,
  'AI-модели партнерств',
  'AI-модели партнерств',
  '1',
  NULL
WHERE NOT EXISTS (
  SELECT 1
  FROM artefact_values
  WHERE artefact_id = 7
    AND artefact_value = 'AI-модели партнерств'
);
`

export { addAiPartnershipsDsStreamInMrmSql, addAiPartnershipsDsStreamInSumSql }
