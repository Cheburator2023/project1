const fixDsStreamSingleSelectSql: string = `
UPDATE artefacts
SET artefact_type_id = 3
WHERE artefact_id = 2074
  AND artefact_tech_label = 'ds_stream';
`

export { fixDsStreamSingleSelectSql }
