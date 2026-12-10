const deactivateDuplicateModelIndicatorValuesSql: string = `
UPDATE artefact_realizations_new
SET artefact_value_id = 228
WHERE artefact_id = 2012
  AND artefact_value_id = 484;

UPDATE artefact_realizations_new
SET artefact_value_id = 229
WHERE artefact_id = 2012
  AND artefact_value_id = 485;

UPDATE artefact_values
SET is_active_flg = '0'
WHERE artefact_id = 2012
  AND artefact_value_id IN (484, 485);
`

export { deactivateDuplicateModelIndicatorValuesSql }
