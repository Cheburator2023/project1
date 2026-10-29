// История сохраняется: закрытие действующих значений и вставка новых.
// Даты очищаются в обеих БД; решение о внедрении меняется только в СУМ-РМ.
type IntroductionDateRealizationsTable =
  | 'artefact_realizations'
  | 'artefact_realizations_new'

const buildClearIntroductionDateArtefactsSql = (
  realizationsTable: IntroductionDateRealizationsTable
): string => `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE ${realizationsTable} IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE artefacts IN SHARE MODE;
CREATE TEMP TABLE artefact_cleanup_targets (
    model_id varchar(4000) NOT NULL,
    artefact_tech_label varchar(4000) NOT NULL,
    PRIMARY KEY (model_id, artefact_tech_label)
) ON COMMIT DROP;

INSERT INTO artefact_cleanup_targets (model_id, artefact_tech_label)
VALUES
    ('96781c53-aeed-11ee-9a6d-0a58010403cb', 'date_of_introduction_into_operation'),
    ('3fca5c73-aeee-11ee-9a6d-0a58010403cb', 'date_of_introduction_into_operation'),
    ('d61517ec-aeee-11ee-9a6d-0a58010403cb', 'date_of_introduction_into_operation'),
    ('4a0a84c1-d0c2-11ee-a34a-0a580107025e', 'date_of_introduction_into_operation'),
    ('5bfb8b38-953d-11ef-b049-8215a604741b', 'date_of_introduction_into_operation');

DO $$
DECLARE
    invalid_artefacts text;
BEGIN
    SELECT string_agg(
               format('tech_label=%L, count=%s', checked.artefact_tech_label, checked.artefact_count),
               E'\n' ORDER BY checked.artefact_tech_label
           )
      INTO invalid_artefacts
      FROM (
          SELECT target.artefact_tech_label,
                 count(artefact.artefact_id) AS artefact_count
            FROM (
                SELECT DISTINCT artefact_tech_label
                  FROM artefact_cleanup_targets
            ) target
            LEFT JOIN artefacts artefact
              ON artefact.artefact_tech_label = target.artefact_tech_label
           GROUP BY target.artefact_tech_label
          HAVING count(artefact.artefact_id) <> 1
      ) checked;

    IF invalid_artefacts IS NOT NULL THEN
        RAISE EXCEPTION E'Ожидался ровно один артефакт для каждого tech label:\n%', invalid_artefacts;
    END IF;
END
$$;

CREATE TEMP TABLE resolved_artefact_cleanup_targets ON COMMIT DROP AS
SELECT target.model_id,
       artefact.artefact_id
  FROM artefact_cleanup_targets target
  JOIN artefacts artefact
    ON artefact.artefact_tech_label = target.artefact_tech_label;

UPDATE ${realizationsTable} realization
   SET effective_to = current_timestamp(0)
  FROM resolved_artefact_cleanup_targets target
 WHERE realization.model_id = target.model_id
   AND realization.artefact_id = target.artefact_id
   AND realization.effective_to = timestamp '9999-12-31 23:59:59';

INSERT INTO ${realizationsTable} (
    artefact_id,
    model_id,
    artefact_value_id,
    artefact_string_value,
    effective_from,
    effective_to
)
SELECT
    artefact_id,
    model_id,
    NULL,
    NULL,
    current_timestamp(0),
    timestamp '9999-12-31 23:59:59'
  FROM resolved_artefact_cleanup_targets;
`

const correctImplementationDecisionsSql = `
LOCK TABLE artefact_values IN SHARE MODE;
DO $decision$
DECLARE
    target record;
    decision_artefact integer;
    artefact_count integer;
    active_count integer;
    current_value text;
    current_value_id numeric;
    target_value_id numeric;
    target_value text;
    dictionary_value text;
    current_from timestamp;
    effective_at timestamp := current_timestamp(0);
BEGIN
    SELECT count(*), min(artefact_id)
      INTO artefact_count, decision_artefact
      FROM artefacts
     WHERE artefact_tech_label = 'solution_to_implement_model';
    IF artefact_count <> 1 THEN
        RAISE EXCEPTION '028: ожидался один solution_to_implement_model, найдено %', artefact_count;
    END IF;

    SELECT count(*), min(artefact_value_id), min(artefact_value)
      INTO artefact_count, target_value_id, target_value
      FROM artefact_values
     WHERE artefact_id = decision_artefact
       AND artefact_value ILIKE '%не внедряется%'
       AND is_active_flg = '1';
    IF artefact_count <> 1 THEN
        RAISE EXCEPTION '028: ожидалось одно активное значение Не внедряется для solution_to_implement_model, найдено %', artefact_count;
    END IF;

    FOR target IN SELECT model_id FROM artefact_cleanup_targets ORDER BY model_id LOOP
        SELECT count(*) INTO active_count
          FROM artefact_realizations_new
         WHERE model_id = target.model_id
           AND artefact_id = decision_artefact
           AND effective_to = timestamp '9999-12-31 23:59:59';
        IF active_count <> 1 THEN
            RAISE WARNING '028: модель %, solution_to_implement_model: активных записей %, корректировка решения пропущена', target.model_id, active_count;
            CONTINUE;
        END IF;

        SELECT artefact_string_value, artefact_value_id, effective_from
          INTO current_value, current_value_id, current_from
          FROM artefact_realizations_new
         WHERE model_id = target.model_id
           AND artefact_id = decision_artefact
           AND effective_to = timestamp '9999-12-31 23:59:59';

        -- При ссылке на справочник проверяем и принадлежность значения артефакту.
        IF current_value_id IS NOT NULL THEN
            SELECT count(*), min(artefact_value)
              INTO artefact_count, dictionary_value
              FROM artefact_values
             WHERE artefact_id = decision_artefact
               AND artefact_value_id = current_value_id;
            IF artefact_count <> 1 OR dictionary_value IS NULL THEN
                RAISE WARNING '028: модель %, некорректная ссылка artefact_value_id=%; корректировка решения пропущена', target.model_id, current_value_id;
                CONTINUE;
            END IF;
            IF current_value IS NOT NULL AND lower(btrim(current_value)) IS DISTINCT FROM lower(btrim(dictionary_value)) THEN
                RAISE WARNING '028: модель %, строка решения не совпадает со справочником; корректировка решения пропущена', target.model_id;
                CONTINUE;
            END IF;
            current_value := dictionary_value;
        END IF;
        IF current_value_id = target_value_id THEN
            CONTINUE;
        END IF;
        IF current_value IS NULL OR lower(btrim(current_value)) NOT IN ('внедряется', 'не внедряется') THEN
            RAISE WARNING '028: модель %, неожиданное решение %; корректировка решения пропущена', target.model_id, current_value;
            CONTINUE;
        END IF;
        IF current_from IS NULL OR current_from > effective_at THEN
            RAISE WARNING '028: модель %, недопустимое начало интервала %; корректировка решения пропущена', target.model_id, current_from;
            CONTINUE;
        END IF;

        UPDATE artefact_realizations_new
           SET effective_to = effective_at
         WHERE model_id = target.model_id
           AND artefact_id = decision_artefact
           AND effective_to = timestamp '9999-12-31 23:59:59';

        INSERT INTO artefact_realizations_new (
            artefact_id, model_id, artefact_value_id, artefact_string_value,
            artefact_custom_type, effective_from, effective_to
        ) VALUES (
            decision_artefact, target.model_id, target_value_id, target_value,
            'solution_to_implement_model', effective_at,
            timestamp '9999-12-31 23:59:59'
        );
    END LOOP;
END;
$decision$;
`

export const correctIntroductionDates29102026InSumSql =
  buildClearIntroductionDateArtefactsSql('artefact_realizations')

export const correctIntroductionDatesAndDecisions29102026InMrmSql = `
${buildClearIntroductionDateArtefactsSql('artefact_realizations_new')}
${correctImplementationDecisionsSql}
`

