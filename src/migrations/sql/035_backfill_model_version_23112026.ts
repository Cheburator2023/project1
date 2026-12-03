// Замечание_23112026.xlsx, Лист1: список моделей.
// Реестр берёт «Версию модели» из models_new.model_version.
// На стенде, где запускается миграция, значение берётся из открытой строки
// артефакта model_version в artefact_realizations_new.
// Пустую колонку заполняем этой строкой. Уже заполненную не перезаписываем.
// Нет модели, нет одной открытой строки истории или в ней несколько разных значений — пропускаем.
export const backfillModelVersionFromHistory23112026InMrmSql = `
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';
LOCK TABLE models_new IN SHARE ROW EXCLUSIVE MODE;
LOCK TABLE artefact_realizations_new IN SHARE MODE;
LOCK TABLE artefacts IN SHARE MODE;

CREATE TEMP TABLE model_version_backfill_targets (
    model_id varchar(4000) PRIMARY KEY
) ON COMMIT DROP;

INSERT INTO model_version_backfill_targets (model_id)
VALUES
    ('000e48cb-d1ce-4f46-a6a5-82443c91b7a8'),
    ('058ad9ec-5234-4df2-b68d-d430f0c1e95e'),
    ('0599dee3-725f-4980-b533-0f41932f27f4'),
    ('071d96ce-5719-4f3b-bcfc-af53d9d9b51d'),
    ('07ce5e22-a0ca-4acb-a021-0bdd904751b5'),
    ('08d43bf8-7295-4188-85d8-fbe37410594c'),
    ('0acebc6b-c1a3-44be-82f4-d29f2ecee4c6'),
    ('0fb5ab9b-081b-4bd8-93ec-cad68d90ddee'),
    ('16fae526-b87c-4d72-81d7-2fe799431545'),
    ('1811f81e-4858-4cc1-9277-25df122d7c92'),
    ('18962e27-173d-4bb8-9022-526d753395a7'),
    ('18af1db4-d1ae-4236-a2c5-c15b545d744d'),
    ('19e1b5eb-d1a0-4626-aac0-6efa9fe5e4ba'),
    ('1a9c02fc-65f7-49ff-98a6-88c6f8407598'),
    ('1b72d6a5-5862-4f04-bad4-7743580e2e93'),
    ('1c8c39a7-d73e-4ceb-bf60-5b024e24c2d3'),
    ('1c9092ba-ccda-4fec-8917-cfb4bf664c87'),
    ('1da491b7-e3eb-46f3-b32a-ca550b97e657'),
    ('1f90478a-9d19-4605-8c5f-8ff5a4b7b16e'),
    ('221ca71a-6851-446a-965d-0b88f01309f6'),
    ('2776d47f-9bfa-41ff-89f9-223153bce6fd'),
    ('291e1c57-eef9-459b-9f91-9832e0245bce'),
    ('2c41b744-8804-4f2c-94ce-abba26daa698'),
    ('2e0f82b5-45f4-4c6f-8548-9645e3457fdf'),
    ('2e32ba79-8b19-4388-9abb-68f56d704065'),
    ('2eaae4ba-3f45-448a-82d3-f2e375cd3581'),
    ('2eeb029c-31a7-4811-aff6-3bfff5c673a7'),
    ('2fba9ae5-d642-44e5-8a1f-7e7f8e82843b'),
    ('2ff71ad6-3586-4554-a7ad-213a2e5355fd'),
    ('3405b7da-ccd5-444a-bf18-deca56845e2f'),
    ('38cc366f-a6a8-4b6f-a135-c5f2234d7e7b'),
    ('3b6fb3af-7aa0-426e-90df-0766161c656d'),
    ('3baec326-18c5-4791-a550-f4c111001fff'),
    ('3dfa6ac2-063a-4e18-a28d-31ad646820cf'),
    ('3e6b80f6-2d06-426f-9760-87d198f33c0a'),
    ('3f9abe69-b39a-48f9-9736-de76c726ac0d'),
    ('404a60ce-2061-412c-ad67-5fbc1b0b5939'),
    ('43b08885-2e77-4c4b-a323-23f72bb61bf1'),
    ('4455904a-95c8-4167-8629-206a66d77436'),
    ('44b6dbca-bf52-4e5a-9f52-bb396a753d5a'),
    ('44cfcc31-e1fa-4d74-82ff-d07d1fa650cf'),
    ('4877d6f1-c901-4d69-8e8d-0e90a70184bc'),
    ('4d3850af-84be-4282-ad52-94ef579beebf'),
    ('4e16249c-ba2f-4dd0-bbe6-e255f12b682c'),
    ('508cdce8-80f7-4d29-89b6-ef4522006835'),
    ('50b1e858-6b37-4fae-9906-dd85e0dfb440'),
    ('53d2e924-cd37-463e-ab02-b6a196305b66'),
    ('5457656d-3587-40f9-946a-d35851f963b7'),
    ('55d723ba-0660-49d8-8fdf-f9181fc72197'),
    ('5724568a-e930-4620-8c63-6b4e518642d8'),
    ('580deea2-db6b-481d-9cf5-c0025ca48bbe'),
    ('5ac24f25-a0a3-4f8f-9f38-6c5f972a41c1'),
    ('5fbf0228-0563-4c51-b149-c9f00d2b313d'),
    ('62d7eb4f-496c-4d7a-9d88-5b716b63c327'),
    ('6395115b-8788-4301-b97f-32dccb16b84a'),
    ('6426ecb3-8de6-47e8-9ee9-31fa76107ea3'),
    ('6ce60a6c-440b-4ae2-9e82-d0b65dd4aea0'),
    ('6d62ddc9-7604-4e5c-b5fb-0f2cef84cfdd'),
    ('7112d228-0b5e-498c-ae03-3e4846720357'),
    ('73ca4ded-e2d1-458a-bfab-a4cb7fff0a3b'),
    ('7615f9c4-c0ad-43a6-9883-a7c03e57fa96'),
    ('77018921-00cd-4189-9752-90f70f80ff26'),
    ('78c9b89f-d7db-4e95-b1ab-cee73b935b90'),
    ('78f4afb5-6349-4dda-81b7-d7d6a885bcf2'),
    ('7b11ba7e-11df-4ee0-ac67-598c67875a2b'),
    ('7d5463b1-e23b-4944-9a07-e9617cbcdcee'),
    ('7d7cae0f-6887-40d3-b71a-1fa702b40eca'),
    ('83ba40c2-2606-4c58-8155-41a59341be01'),
    ('8483bb2d-a8b5-45cb-aa90-ac894ca4f2d6'),
    ('84f5d363-62e8-4c99-821b-276716e826a8'),
    ('865bd27b-9a9f-4d6d-9d81-e2493bfd0e41'),
    ('86ff971b-ae77-44b0-834d-059ed45cd9e3'),
    ('873ef0d7-3c81-4921-af85-b7e6543a6b50'),
    ('8a0c181d-8304-4f0c-9eea-344d7b32e8e9'),
    ('8bd4beb7-7b38-48db-9002-5fb2c742e669'),
    ('919811a5-78ee-442f-96c2-ba5e494fd260'),
    ('919dd9cf-92a3-47ba-909e-19a8971518ed'),
    ('927cfd61-51b3-4412-987a-6b6820227dd5'),
    ('940cfeb1-740e-4274-aff0-1e09d71ec1ec'),
    ('998a6265-dedd-46e8-93d2-70a19cbd040b'),
    ('9acd7142-d883-4541-abbb-eddf67c4f5c3'),
    ('9b2003fd-bcba-4634-8784-2da1d1225337'),
    ('9ee26e16-4e96-4b45-b952-2766e4ff3bfa'),
    ('a20f6292-abb3-4ed6-801c-48f8df6d1e31'),
    ('a25db8d9-b219-4594-9a3c-7388137bee55'),
    ('a269df98-c88b-4bbb-af8c-85f2a4164e5e'),
    ('a35a28be-1310-42e6-b148-8ba57ec967cf'),
    ('a476d308-fd7a-4fd8-a1ca-7abef51f0503'),
    ('a500650a-4eac-4208-b6ed-4f7af93863a9'),
    ('a81ed285-e2fc-466d-b5c5-32bc30cb6376'),
    ('a8b6f8b5-7750-43c7-b966-d0ae061d4e59'),
    ('af9e3796-34b6-4816-b1cf-1e86c5167a14'),
    ('b0356882-3bed-4023-99cf-0f70ab926654'),
    ('b03baad7-2ec4-4b56-99c8-3cfe2f7737d1'),
    ('b05ee833-315b-461d-ad25-1a6fbbf7c8f8'),
    ('b2890691-cac2-4e4e-bd9f-a64c7e55015b'),
    ('b2b5d4e0-c363-478c-a31d-b1b55bf03527'),
    ('b546f098-84a0-4a49-b6ba-8fa2fcb5627c'),
    ('b807ba0e-6cdc-45ee-bb69-5be88731c88f'),
    ('bcd2eec3-4f17-4908-b092-fee1b45ddc8d'),
    ('be1f12e1-15fd-4059-89c0-c0df0ecc95a0'),
    ('be42b1b6-ace3-4879-aeda-38a230cc0481'),
    ('bed4690f-1c22-4ea0-9080-6d1399185280'),
    ('bf91a624-7a38-4f9d-b74d-61f423f6d212'),
    ('c0b5ec79-8ad5-4a9c-b77d-922b8a532067'),
    ('c3948a8f-6eda-4792-8b0f-19b33d3f6543'),
    ('c77a050e-bd75-4df3-996d-e60151803278'),
    ('c7895ae8-bd67-45d1-b411-83daa1b169a5'),
    ('c95705e0-c2ba-414f-8138-5f15517333ad'),
    ('c991362e-ff34-4731-9d2b-d8107861c8f5'),
    ('c998ed24-5141-4641-b967-3b53bc3c64be'),
    ('ca22a797-a032-4690-b4c3-8899c44594f1'),
    ('cc48db90-32fe-4048-97f5-e34665b8e6e0'),
    ('cf1bf0fe-635c-4367-9774-698feadde834'),
    ('cfa58639-30e6-4342-9fa1-185090ee29e3'),
    ('d321c21c-f900-4e36-addf-a2b1b97a17ae'),
    ('d586a03d-603a-4562-bdce-caee5cbf2405'),
    ('d70f57f8-be07-442b-bf9e-3e11173181a3'),
    ('d7e1fd68-8251-46c4-82c9-0ce014f50eb1'),
    ('d99cb4aa-e1cc-420b-987f-05471c01b8e3'),
    ('d9d15530-28fb-4aaa-b834-3fe38bf24b51'),
    ('da16122b-65ef-4988-a5f0-eb00b1d4b0a2'),
    ('da736c81-0d6b-4ae7-8820-728a2a5a6416'),
    ('ddd22c49-e22b-4236-94d5-1228f5b121a0'),
    ('e2066397-c7ba-4ee5-b32e-a487d1842593'),
    ('e2127dae-571f-43ad-bc4a-f19fefe05cb1'),
    ('e29457ff-05a4-4706-9b07-77238ef10f22'),
    ('e6d0c7b1-4194-4b23-afdb-ccfab3ba5fd6'),
    ('e7fbbf97-a030-4166-84eb-a4521c409750'),
    ('e9360b26-504a-4c35-ae59-67fa20d7e027'),
    ('ebf4d40a-017f-47dd-9e5f-cd1ec66a0af9'),
    ('ed342a45-e27d-47f9-a29d-6ab703fd4a59'),
    ('ee12a111-5bbf-4a2d-b266-257245f99630'),
    ('ee49eeed-44a0-4d5f-a25b-a3a9a5c7d89d'),
    ('ef28b15d-0dee-44fc-8bb1-448e5d57a56b'),
    ('efe1578b-d0f0-4d46-99f6-4671813ef41b'),
    ('f58780d2-443c-4f87-a98d-e9302342f38e'),
    ('f5dfc09d-63d2-4fec-a996-6cfa900083ca'),
    ('f77be54c-267b-42b2-a45d-b5430fc21d53'),
    ('f9fb7521-1cf3-43ae-904f-39704efeca0e'),
    ('fadfc0a2-07c0-49c9-9e54-c2c44d8f46cd');

DO $$
DECLARE
    artefact_count integer;
    target_artefact_id numeric;
    missing_model record;
    unresolved_model record;
    conflict_model record;
    updated_count integer;
BEGIN
    SELECT count(*), min(artefact_id)
      INTO artefact_count, target_artefact_id
      FROM artefacts
     WHERE artefact_tech_label = 'model_version';

    IF artefact_count <> 1 THEN
        RAISE EXCEPTION '035: expected one model_version artefact, found %', artefact_count;
    END IF;

    CREATE TEMP TABLE model_version_history ON COMMIT DROP AS
    SELECT target.model_id,
           min(btrim(realization.artefact_string_value)) AS model_version
      FROM model_version_backfill_targets target
      JOIN artefact_realizations_new realization
        ON realization.model_id = target.model_id
       AND realization.artefact_id = target_artefact_id
       AND realization.effective_to = timestamp '9999-12-31 23:59:59'
       AND nullif(btrim(realization.artefact_string_value), '') IS NOT NULL
     GROUP BY target.model_id
    HAVING count(DISTINCT btrim(realization.artefact_string_value)) = 1;

    FOR missing_model IN
        SELECT target.model_id
          FROM model_version_backfill_targets target
         WHERE NOT EXISTS (
             SELECT 1
               FROM models_new model
              WHERE model.model_id = target.model_id
         )
    LOOP
        RAISE WARNING '035: модель % отсутствует в models_new, пропущена', missing_model.model_id;
    END LOOP;

    FOR unresolved_model IN
        SELECT target.model_id
          FROM model_version_backfill_targets target
          JOIN models_new model
            ON model.model_id = target.model_id
         WHERE nullif(btrim(model.model_version), '') IS NULL
           AND NOT EXISTS (
               SELECT 1
                 FROM model_version_history history
                WHERE history.model_id = target.model_id
           )
    LOOP
        RAISE WARNING '035: у модели % нет одной открытой версии в истории, значение не записано',
            unresolved_model.model_id;
    END LOOP;

    FOR conflict_model IN
        SELECT model.model_id,
               btrim(model.model_version) AS current_version,
               history.model_version AS history_version
          FROM models_new model
          JOIN model_version_history history
            ON history.model_id = model.model_id
         WHERE nullif(btrim(model.model_version), '') IS NOT NULL
           AND btrim(model.model_version) IS DISTINCT FROM history.model_version
    LOOP
        RAISE WARNING '035: у модели % model_version уже заполнен (%), значение из истории % не записано',
            conflict_model.model_id,
            conflict_model.current_version,
            conflict_model.history_version;
    END LOOP;

    UPDATE models_new model
       SET model_version = history.model_version
      FROM model_version_history history
     WHERE model.model_id = history.model_id
       AND nullif(btrim(model.model_version), '') IS NULL;

    GET DIAGNOSTICS updated_count = ROW_COUNT;

    RAISE NOTICE '035: заполнено model_version у % моделей', updated_count;
END
$$;
`
