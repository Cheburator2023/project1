// Контекст:
// 1) У этих 5 атрибутов требование аналитика — "Синхронизации нет" (значение и история
//    из SUM не должны попадать в СУРМ). Запись уже шла только в СУРМ (MRM-only в models.service.ts),
//    но в artefact_history_source стояло history_source='merge' — из-за этого СУРМ при показе
//    истории всё равно подтягивал и склеивал записи из SUM. Правим маршрутизацию на 'mrm'.
// 2) У segment_name и implementation_segment требование аналитика изначально предполагало разовый
//    перенос значения из SUM (стояло history_source='partial_sync'), но значение в реестре СУРМ
//    структурно никогда не подставляется (artefact_id 58 и 785 не выбираются в sql/sum/getModels.ts).
//    Решение: оставить эти атрибуты без синхронизации полностью — и значение, и история должны
//    смотреть только в базу СУРМ, не в SUM. Правим маршрутизацию на 'mrm'.
// 3) У responsible_for_significance_validity требование аналитика — разовая синхронизация (значение из
//    SUM один раз, дальше независимо), это описание 'partial_sync', а не 'merge' (который и не
//    отключается никогда, и всё равно не отдаёт значение — artefact_id 799 был не в sql/sum/getModels.ts,
//    это исправлено отдельно, тем же коммитом). Правим маршрутизацию с 'merge' на 'partial_sync'.
// 4) У target и data_source_description аналитик явно просит правило 'merge' (склейка истории по датам,
//    дедуп дублей, значение — у кого новее). ВАЖНО: для target сначала попробовали 'sum' (постоянная
//    двусторонняя запись в одну базу) — откатили, потому что это ломает историю для уже
//    существующих моделей: 'sum' читает историю только из SUM (см. api.service.ts::getModelHistory),
//    а у моделей, где target уже редактировали через СУРМ при старом partial_sync, эта правка лежит
//    только в базе СУРМ — с правилом 'sum' она пропала бы из истории. 'merge' читает и SUM, и СУРМ
//    всегда, старые данные не теряются. Оба атрибута добавлены в TIMESTAMP_PRIORITY_ARTEFACTS +
//    SUM/MRM_ARTEFACT_ID_MAPPINGS (merge-strategies.constants.ts, artefact-ids.constants.ts) и в
//    sumrmConfig.js на стороне SUM — так же, как уже работает для rfd и остальных 3 атрибутов.
//    Для data_source_description важно: артефакт в SUM — НЕ id=103 ("Основные источники данных",
//    file_object_storage — был бы конфликт типов), а id=809 ("datamart_desc", "Описание источника для
//    разработки", text) — так явно указал аналитик, типы совпадают с MRMS, конфликта нет.
export const fixValidationHistorySourceToMrmSql = `
DO $$
DECLARE
    updated_count INTEGER;
BEGIN
    UPDATE artefact_history_source h
       SET history_source = 'mrm'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'merge'
       AND a.artefact_tech_label IN (
           'validation_report_approve_date',
           'validation_result_approve_date',
           'validation_period',
           'validation_department',
           'validation_result'
       );

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 5 THEN
        RAISE EXCEPTION 'Expected to update exactly 5 rows (validation_* merge -> mrm), got %', updated_count;
    END IF;

    UPDATE artefact_history_source h
       SET history_source = 'mrm'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'partial_sync'
       AND a.artefact_tech_label IN (
           'segment_name',
           'implementation_segment'
       );

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 2 THEN
        RAISE EXCEPTION 'Expected to update exactly 2 rows (segment_name/implementation_segment partial_sync -> mrm), got %', updated_count;
    END IF;

    UPDATE artefact_history_source h
       SET history_source = 'partial_sync'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'merge'
       AND a.artefact_tech_label = 'responsible_for_significance_validity';

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 1 THEN
        RAISE EXCEPTION 'Expected to update exactly 1 row (responsible_for_significance_validity merge -> partial_sync), got %', updated_count;
    END IF;

    UPDATE artefact_history_source h
       SET history_source = 'merge'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'partial_sync'
       AND a.artefact_tech_label IN (
           'target',
           'data_source_description'
       );

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 2 THEN
        RAISE EXCEPTION 'Expected to update exactly 2 rows (target/data_source_description partial_sync -> merge), got %', updated_count;
    END IF;
END
$$;
`
