-- Закрытие активного значения атрибута «Стрим-исполнитель» (artefact_id = 2074)
-- для трёх моделей без установки нового значения. Ручной запуск на БД mrms.
--
-- Проверка ДО запуска (ожидаются активные записи по перечисленным моделям):
--   SELECT model_id, artefact_string_value, effective_from, effective_to, creator
--   FROM mrms.artefact_realizations_new
--   WHERE artefact_id = 2074
--     AND model_id IN ('3d3d84f4-a0f8-11ef-b049-8215a604741b',
--                      '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
--                      'faf56a67-a403-11f0-85e7-6acaf3e539fd')
--   ORDER BY model_id, effective_from;
--
-- Проверка ПОСЛЕ запуска (ожидается 0 строк):
--   SELECT model_id, artefact_string_value
--   FROM mrms.artefact_realizations_new
--   WHERE artefact_id = 2074
--     AND effective_to = timestamp '9999-12-31 23:59:59'
--     AND model_id IN ('3d3d84f4-a0f8-11ef-b049-8215a604741b',
--                      '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
--                      'faf56a67-a403-11f0-85e7-6acaf3e539fd');
--
-- Откат (подставить время запуска из лога вместо :run_time):
--   UPDATE mrms.artefact_realizations_new
--      SET effective_to = timestamp '9999-12-31 23:59:59'
--    WHERE artefact_id = 2074
--      AND effective_to = timestamp ':run_time'
--      AND model_id IN ('3d3d84f4-a0f8-11ef-b049-8215a604741b',
--                       '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
--                       'faf56a67-a403-11f0-85e7-6acaf3e539fd');

BEGIN;

UPDATE mrms.artefact_realizations_new
   SET effective_to = CURRENT_TIMESTAMP(0)
 WHERE artefact_id = 2074
   AND effective_to = timestamp '9999-12-31 23:59:59'
   AND model_id IN (
       '3d3d84f4-a0f8-11ef-b049-8215a604741b',
       '6ce7fe6c-bf2e-11f1-98c1-8aae75d98f65',
       'faf56a67-a403-11f0-85e7-6acaf3e539fd'
   );

COMMIT;