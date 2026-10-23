const correctBpmnInstancesSql20102026 = `
UPDATE bpmn_instances SET effective_to = '2026-08-19 10:41:46'
WHERE model_id = '08710382-9ba1-11f1-9e82-da046c0c52d0' AND bpmn_instance_id = '5044020f-9ba1-11f1-9e82-da046c0c52d0';

UPDATE bpmn_instances SET effective_to = '2026-10-06 13:08:59'
WHERE model_id = '08710382-9ba1-11f1-9e82-da046c0c52d0' AND bpmn_instance_id = '82ebd70d-9ba1-11f1-9e82-da046c0c52d0';

UPDATE bpmn_instances SET effective_to = '2026-10-05 13:55:28'
WHERE model_id = '3f3883a8-c0c3-11f1-98c1-8aae75d98f65' AND bpmn_instance_id = '58adbcc6-c0c4-11f1-98c1-8aae75d98f65';

UPDATE bpmn_instances SET effective_to = '2026-09-10 11:12:08'
WHERE model_id = '2ff08f0b-4e3a-11f1-9a48-92094763335c' AND bpmn_instance_id = '1cfa0ef4-8107-11f1-a193-3e9f635192bf';

UPDATE bpmn_instances SET effective_to = '2026-09-10 11:24:07'
WHERE model_id = '2ff08f0b-4e3a-11f1-9a48-92094763335c' AND bpmn_instance_id = 'be0edec2-acf0-11f1-9e82-da046c0c52d0';
`

export { correctBpmnInstancesSql20102026 }
