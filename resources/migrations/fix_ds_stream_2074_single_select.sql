-- СУРМ (Postgres mrms): ds_stream (artefact_id = 2074) — single select вместо multi-dropdown.
--
-- Было: artefact_type_id = 5 (MULTI_DROPDOWN) → UI с чекбоксами, несколько active-записей.
-- Стало: artefact_type_id = 3 (DROPDOWN) → один стрим на модель, как в СУМ (artefact 7).
--
-- is_multi_fill_flg уже '0' — меняем только тип отображения.
-- Дубликаты active в artefact_realizations_new этот скрипт НЕ чистит (отдельная задача).
--
-- Проверка ДО:
--   SELECT artefact_id, artefact_tech_label, artefact_type_id, is_multi_fill_flg
--   FROM artefacts WHERE artefact_id = 2074;
--
-- Проверка ПОСЛЕ — тот же SELECT (ожидаем artefact_type_id = 3).
--
-- UI: форма модели SURM → «Стрим-исполнитель» — одиночный dropdown, не multi-select.

UPDATE artefacts
SET artefact_type_id = 3
WHERE artefact_id = 2074
  AND artefact_tech_label = 'ds_stream';
