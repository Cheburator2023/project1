// Контекст: миграция 021_backfill_artefact_sync_cutover уже один раз прошла и
// отсечку не отредактировать (checksum-леджер), поэтому фикс — новой миграцией.
//
// Два отличия от 021:
// 1) Убрали фильтр по creator (раньше требовали "реальный" автор — не пусто,
//    не 'unknown'). Теперь не важно: если у модели есть ЛЮБАЯ запись в МРМС
//    для partial_sync-атрибута — отсечка должна быть создана. Причина: после
//    фикса sql/models/sum-rm/history.ts (убрали фильтр по дате на МРМС-
//    стороне) МРМС-записи показываются все, без разбора по дате — но только
//    если отсечка вообще СУЩЕСТВУЕТ (api.service.ts: при cutoverAt === null
//    код идёт в ветку "только SUM" и МРМС не запрашивает вообще). Значит,
//    сам факт существования отсечки важнее, чем раньше, а кто автор записи —
//    уже не критично, раз на видимость это больше не влияет.
// 2) Это переиспользует правило 021 (DISTINCT ON + самая ранняя effective_from
//    + LEAST при конфликте) для любых атрибутов, у которых правило
//    partial_sync СЕЙЧАС (на момент выполнения ЭТОЙ миграции) — а не на
//    момент выполнения 021. Специально поставлена ПОСЛЕ 023
//    (fix_sum_rule_attributes_to_matching_type), чтобы подхватить сразу оба
//    набора новых partial_sync-атрибутов: responsible_for_significance_validity
//    (стал partial_sync миграцией 022) и business_customer_departament (стал
//    partial_sync миграцией 023) — если бы бэкфил шёл раньше их обоих, он бы
//    опять никого из них не увидел, ровно та же причина, по которой 021 в
//    своё время не подхватила responsible_for_significance_validity.
export const backfillArtefactSyncCutoverAnyCreatorSql = `
WITH ps AS (
    SELECT a.artefact_id
    FROM artefacts a
    INNER JOIN artefact_history_source hs
      ON hs.artefact_id = a.artefact_id
     AND hs.model_source = 'sum'
     AND hs.history_source = 'partial_sync'
),
first_real AS (
    SELECT DISTINCT ON (ar.model_id, ar.artefact_id)
        ar.model_id::uuid AS model_id,
        ar.artefact_id,
        ar.effective_from AS cutover_at,
        ar.creator AS broken_by
    FROM artefact_realizations_new ar
    INNER JOIN ps ON ps.artefact_id = ar.artefact_id
    ORDER BY ar.model_id, ar.artefact_id, ar.effective_from ASC
)
INSERT INTO artefact_sync_cutover (model_id, artefact_id, cutover_at, broken_by)
SELECT fr.model_id, fr.artefact_id, fr.cutover_at, fr.broken_by
FROM first_real fr
ON CONFLICT (model_id, artefact_id) DO UPDATE
SET
    cutover_at = LEAST(artefact_sync_cutover.cutover_at, EXCLUDED.cutover_at),
    broken_by = CASE
        WHEN EXCLUDED.cutover_at < artefact_sync_cutover.cutover_at
            THEN EXCLUDED.broken_by
        ELSE artefact_sync_cutover.broken_by
    END;
`
