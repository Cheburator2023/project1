const disableModelIndicatorEditingInSumSql = `
UPDATE artefacts
   SET is_edit_flg = '0'
 WHERE artefact_id = 784
   AND artefact_tech_label = 'model_indicator'
   AND (is_edit_flg <> '0' OR is_edit_flg IS NULL);
`

export { disableModelIndicatorEditingInSumSql }
