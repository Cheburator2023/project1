const correctBpmnInstancesSql02122026 = `
update bpmn_instances set effective_to = "2026-11-30 14:10:09" where bpmn_instance_id = "08f38b0e-ecaa-11f1-9de7-4afb76ca5d9e" and model_id = "509c9cbd-d200-11f1-9810-2667dfe6595f";
insert into bpmn_instances VALUES ("9b33e506-ecae-11f1-9de7-4afb76ca5d9e", "509c9cbd-d200-11f1-9810-2667dfe6595f", "2026-11-30 14:10:09", 6, null, "2026-11-30 14:10:09", "9999-12-31 23:59:59.000");
`

export { correctBpmnInstancesSql02122026 }
