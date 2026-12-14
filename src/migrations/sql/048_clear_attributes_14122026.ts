const clearAttributes14122026 = `
update artefact_realizations_new set effective_to = current_timestamp(0) where artefact_id = 2037 and model_id in ('da2ae491-b162-11ef-b049-8215a604741b', '1e72ea06-b167-11ef-b049-8215a604741b');
insert into artefact_realizations_new (artefact_id, model_id) values (2037, 'da2ae491-b162-11ef-b049-8215a604741b');
insert into artefact_realizations_new (artefact_id, model_id) values (2037, '1e72ea06-b167-11ef-b049-8215a604741b');
`

export { clearAttributes14122026 }
