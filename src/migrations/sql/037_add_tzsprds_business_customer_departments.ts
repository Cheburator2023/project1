// COMMON-182. Новые значения справочника business_customer_departament.
// СУМ: «Подразделение бизнес-заказчика / Вадельца модели».
// СУРМ: «Подразделение Владельца Модели / Алгоритма».
// Строки плоские, как у соседних департаментов: управление входит в текст, родителя нет.
const departmentValues = [
  'Департамент транзакционных, зарплатных и сберегательных продуктов',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Дебетовые карты"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Платежи и переводы"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Программы лояльности"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Пушкинская карта"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Развитие технологий зарплатных проектов"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Сегментные продуктовые решения"',
  'Департамент транзакционных, зарплатных и сберегательных продуктов_Управление "Сбережения"'
]

const departmentValueRows = departmentValues
  .map((value, index) => `        (${index + 1}, '${value}')`)
  .join(',\n')

const insertDepartmentValuesSql = (sortOrderSql: string): string => `
    INSERT INTO artefact_values (
        artefact_value_id,
        artefact_id,
        artefact_value,
        artefact_value_label,
        is_active_flg,
        artefact_parent_value_id${sortOrderSql ? ',\n        sort_order' : ''}
    )
    SELECT base.max_id + row_number() OVER (ORDER BY new_value.ord),
           artefact.artefact_id,
           new_value.artefact_value,
           new_value.artefact_value,
           '1',
           NULL${sortOrderSql ? `,\n           ${sortOrderSql}` : ''}
      FROM (
          SELECT COALESCE(MAX(artefact_value_id), 0) AS max_id
            FROM artefact_values
      ) base
      CROSS JOIN artefacts artefact
      CROSS JOIN (
          VALUES
${departmentValueRows}
      ) AS new_value(ord, artefact_value)
     WHERE artefact.artefact_tech_label = 'business_customer_departament'
       AND NOT EXISTS (
           SELECT 1
             FROM artefact_values existing
            WHERE existing.artefact_id = artefact.artefact_id
              AND existing.artefact_value = new_value.artefact_value
       );
`

const buildDepartmentValuesSql = (sortOrderSql: string): string => `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE artefact_values IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE artefacts IN SHARE MODE;

DO $$
DECLARE
    artefact_count integer;
    artefact_type integer;
    inserted_count integer;
BEGIN
    SELECT count(*), min(artefact_type_id)
      INTO artefact_count, artefact_type
      FROM artefacts
     WHERE artefact_tech_label = 'business_customer_departament';

    IF artefact_count <> 1 OR artefact_type IS DISTINCT FROM 5 THEN
        RAISE EXCEPTION '037: expected one multi-dropdown business_customer_departament, found % rows of type %',
            artefact_count, artefact_type;
    END IF;
${insertDepartmentValuesSql(sortOrderSql)}
    GET DIAGNOSTICS inserted_count = ROW_COUNT;

    RAISE NOTICE '037: added % business_customer_departament values', inserted_count;
END
$$;
`

export const addTzsprdsBusinessCustomerDepartmentsInSumSql =
  buildDepartmentValuesSql('')

export const addTzsprdsBusinessCustomerDepartmentsInMrmSql =
  buildDepartmentValuesSql(`(
               SELECT COALESCE(MAX(existing.sort_order), 0)
                 FROM artefact_values existing
                WHERE existing.artefact_id = artefact.artefact_id
           ) + row_number() OVER (ORDER BY new_value.ord)`)
