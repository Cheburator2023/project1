const alterArtefactsAddIsRequiredFlg = `
ALTER TABLE artefacts ADD is_required_flg varchar(1) DEFAULT '1'::character varying NOT NULL;
UPDATE artefacts SET is_required_flg = '0' WHERE artefact_id in (898, 899);
`

export { alterArtefactsAddIsRequiredFlg }
