// Контекст (чек-лист аналитика/тестировщика 28.10, лист «Атрибуты», колонка
// «Фактическое поведение» — явные указания «Изменить тип историчности на X»):
//
// 1) model_risk_type, model_indicator, rating_system_name, validity_approve,
//    implementation_validity — у всех требование аналитика «Синхронизации нет»,
//    но правило в коде было 'sum' (постоянная двусторонняя запись через SUM).
//    Аналитик прямо просит сменить на 'mrm'. Общий паттерн — идентичный тому,
//    что уже чинили миграцией 022 для 7 других атрибутов с тем же требованием.
//
// 2) assignment_contractor, calibration_method — у обоих правило в коде
//    было 'sum', а аналитик просит 'merge'. Для calibration_method ранее
//    стояла пометка «берём отдельной задачей» (поля физически нет в SUM у
//    большинства моделей, атрибут ДАДМ) — решили фиксить сейчас вместе с
//    остальными, по явному запросу аналитика.
//
// 3) business_customer_departament — требование аналитика: разовая
//    синхронизация (первое значение из SUM, дальше независимо) — это
//    'partial_sync', а не 'sum' (постоянная двусторонняя запись).
//
// group_company — тоже был в списке «Не успешно», но аналитик сам не уверен
// в требовании («уточнить у УМРВ нужна ли полная синхронизация») — осознанно
// НЕ трогаем, оставляем sum до прояснения вопроса бизнесом.
export const fixSumRuleAttributesToMatchingTypeSql = `
DO $$
DECLARE
    updated_count INTEGER;
BEGIN
    UPDATE artefact_history_source h
       SET history_source = 'mrm'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'sum'
       AND a.artefact_tech_label IN (
           'model_risk_type',
           'model_indicator',
           'rating_system_name',
           'validity_approve',
           'implementation_validity'
       );

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 5 THEN
        RAISE EXCEPTION 'Expected to update exactly 5 rows (model_risk_type/model_indicator/rating_system_name/validity_approve/implementation_validity sum -> mrm), got %', updated_count;
    END IF;

    UPDATE artefact_history_source h
       SET history_source = 'merge'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'sum'
       AND a.artefact_tech_label IN (
           'assignment_contractor',
           'calibration_method'
       );

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 2 THEN
        RAISE EXCEPTION 'Expected to update exactly 2 rows (assignment_contractor/calibration_method sum -> merge), got %', updated_count;
    END IF;

    UPDATE artefact_history_source h
       SET history_source = 'partial_sync'
      FROM artefacts a
     WHERE h.artefact_id = a.artefact_id
       AND h.model_source = 'sum'
       AND h.history_source = 'sum'
       AND a.artefact_tech_label = 'business_customer_departament';

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    IF updated_count <> 1 THEN
        RAISE EXCEPTION 'Expected to update exactly 1 row (business_customer_departament sum -> partial_sync), got %', updated_count;
    END IF;
END
$$;
`
