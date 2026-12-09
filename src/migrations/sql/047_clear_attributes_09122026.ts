const clearAttributes09122026 = `
update models set models_is_active_flg = '1' where model_id in ('4c463cdf-a266-11ef-b049-8215a604741b', '634c66ea-a266-11ef-b049-8215a604741b');

update artefact_realizations set effective_to = current_timestamp(0) where artefact_id = 888 and model_id in ('da2ae491-b162-11ef-b049-8215a604741b', '1e72ea06-b167-11ef-b049-8215a604741b');
insert into artefact_realizations (artefact_id, model_id) values (888, 'da2ae491-b162-11ef-b049-8215a604741b');
insert into artefact_realizations (artefact_id, model_id) values (888, '1e72ea06-b167-11ef-b049-8215a604741b');`

export { clearAttributes09122026 }
