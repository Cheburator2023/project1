// Обращение 17112026.xlsx, Лист1.
const epic12ModelIds = [
  '03e45135-f5be-11ee-a31a-0a58010403d1',
  '3ddd39da-7281-11ee-a457-0a58010402d9',
  '6ee48dec-50a6-11ef-bd9f-7289db359156',
  '7393e128-8500-11ef-b049-8215a604741b',
  '8015e7d1-f400-11ed-8670-0a5801010376',
  'b2b0cf77-297c-11ef-a58c-ce4c7174bd78',
  'b3c8f30f-8500-11ef-b049-8215a604741b',
  'b9dcbb44-894a-11ee-9a6d-0a58010403cb',
  'd22778c4-6c20-11ef-b31b-32eed338898a',
  'e71a2346-680c-11ee-9d0f-0a5801010611',
  'ec8e9b90-9a89-11ee-9a6d-0a58010403cb',
  'f753a120-7d76-11ee-b98a-0a580104034e',
  'fbfc0308-53ce-11ef-bd9f-7289db359156'
]

// Обращение 17112026.xlsx, Лист4.
const modelData07kControlEpicModelIds = [
  '40fca49c-ce14-11ed-a97c-0a5801020269',
  '43e6dc2e-b713-11f0-8d8a-3e16bf6b4147',
  '6d532a6e-1187-11f1-a469-aeadfb3a0cfa',
  '6ee48dec-50a6-11ef-bd9f-7289db359156',
  '7bcef254-f78b-11f0-98ea-f228069a5ba8',
  '8efa2cf9-08b8-11f0-a52e-6648a57e7fa0',
  '9679888c-7b28-11ef-b049-8215a604741b',
  'ce2ad113-9d67-11f0-85e7-6acaf3e539fd'
]

const epic12Targets = [
  { techLabel: 'model_epic_12', modelIds: epic12ModelIds },
  { techLabel: 'model_epic_12_date', modelIds: epic12ModelIds }
]

const buildClearRequestArtefactsSql = (
  realizationsTable: 'artefact_realizations' | 'artefact_realizations_new',
  targets: { techLabel: string; modelIds: string[] }[]
): string => `
SET LOCAL lock_timeout = '10s';
LOCK TABLE ${realizationsTable} IN SHARE ROW EXCLUSIVE MODE;

DO $$
DECLARE
    target record;
    target_artefact_id numeric;
    active_until constant timestamp := timestamp '9999-12-31 23:59:59';
    effective_at timestamp := clock_timestamp()::timestamp(0);
BEGIN
    FOR target IN
        SELECT tech_label, model_ids
          FROM (VALUES
            ${targets
              .map(
                ({ techLabel, modelIds }) =>
                  `('${techLabel}', ARRAY[${modelIds.map((id) => `'${id}'`).join(', ')}])`
              )
              .join(',\n            ')}
          ) AS targets(tech_label, model_ids)
    LOOP
        SELECT artefact_id INTO STRICT target_artefact_id
          FROM artefacts
         WHERE artefact_tech_label = target.tech_label;

        WITH filled_models AS (
            SELECT DISTINCT model_id
              FROM ${realizationsTable}
             WHERE artefact_id = target_artefact_id
               AND model_id = ANY(target.model_ids)
               AND effective_to = active_until
               AND (artefact_string_value IS NOT NULL OR artefact_value_id IS NOT NULL)
        ), closed AS (
            UPDATE ${realizationsTable} realization
               SET effective_to = effective_at
              FROM filled_models
             WHERE realization.model_id = filled_models.model_id
               AND realization.artefact_id = target_artefact_id
               AND realization.effective_to = active_until
            RETURNING realization.model_id
        )
        INSERT INTO ${realizationsTable} (
            artefact_id, model_id, artefact_value_id, artefact_string_value,
            effective_from, effective_to
        )
        SELECT DISTINCT target_artefact_id, model_id, NULL::numeric, NULL::varchar,
               effective_at, active_until
          FROM closed;
    END LOOP;
END;
$$;
`

export const clearRequest17112026ArtefactsInSumSql =
  buildClearRequestArtefactsSql('artefact_realizations', epic12Targets)

export const clearRequest17112026ArtefactsInMrmSql =
  buildClearRequestArtefactsSql('artefact_realizations_new', [
    ...epic12Targets,
    {
      techLabel: 'model_data_07k_control_epic',
      modelIds: modelData07kControlEpicModelIds
    }
  ])
