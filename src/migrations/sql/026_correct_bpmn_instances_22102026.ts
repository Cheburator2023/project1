const correctBpmnInstancesSql22102026 = `
INSERT INTO bpmn_instances (bpmn_instance_id, model_id, create_dttm, bpmn_key_id, effective_from, effective_to)
VALUES ('f207f688-c16d-11f1-98c1-8aae75d98f65', '08710382-9ba1-11f1-9e82-da046c0c52d0', current_timestamp(0), 24, '2026-10-05 16:55:27', '9999-12-31 23:59:59'),
('6b3a6d4d-c0c4-11f1-98c1-8aae75d98f65', '3f3883a8-c0c3-11f1-98c1-8aae75d98f65', current_timestamp(0), 6, '2026-10-06 13:08:58', '9999-12-31 23:59:59');

UPDATE models SET models_is_active_flg = '1' WHERE model_id = '2ff08f0b-4e3a-11f1-9a48-92094763335c';
`

export { correctBpmnInstancesSql22102026 }
