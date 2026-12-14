import { Injectable } from '@nestjs/common'
import { createHash } from 'crypto'
import { PoolClient } from 'pg'

import { correctModelStagesAndStatusesSql } from './sql/001_correct_model_stages_and_statuses'
import { setValidationReportApproveDateTypeSql } from './sql/002_set_validation_report_approve_date_type'
import { resetStuckModelArchivingSql } from './sql/003_reset_stuck_model_archiving'
import {
  clearReleaseAndEpicArtefactsInMrmSql,
  clearReleaseAndEpicArtefactsInSumSql
} from './sql/004_clear_release_and_epic_artefacts'
import { enableImplementationDocSetFileEditingSql } from './sql/005_enable_implementation_doc_set_file_editing'
import {
  clearIntroductionDateArtefactInMrmSql,
  clearIntroductionDateArtefactInSumSql
} from './sql/006_clear_introduction_date_artefact'
import { enableImplementationDocSetFileEditingWithNullSql } from './sql/007_enable_implementation_doc_set_file_editing_with_null'
import { restrictMipmArtefactRolesSql } from './sql/007_restrict_mipm_artefact_roles'
import { correctBpmnInstancesSql } from './sql/008_correct_bpmn_instances'
import { clearImplementationValidityInMrmSql } from './sql/009_clear_implementation_validity'
import {
  clearModelEpic12ArtefactsInMrmSql,
  clearModelEpic12ArtefactsInSumSql
} from './sql/010_clear_model_epic_12_artefacts'
import { applyModelStateCorrections1661Sql } from './sql/011_apply_model_state_corrections_1661'
import { resetAllModelRecalcAttemptsSql } from './sql/012_reset_all_model_recalc_attempts'
import {
  correctModelNamesInSumSql,
  correctModelNamesInMrmSql
} from './sql/013_correct_model_names'
import { clearImplementationValidityInSumSql } from './sql/014_clear_implementation_validity_in_sum'
import { applyModelStateCorrections21092026Sql } from './sql/015_apply_model_state_corrections_21092026'
import {
  clearModelDecommissionDateInSumSql,
  clearModelDecommissionDateInMrmSql
} from './sql/016_clear_model_decommission_date'
import {
  clearRequestClosureArtefactsInSumSql,
  clearRequestClosureArtefactsInMrmSql
} from './sql/017_clear_request_closure_artefacts_24092026'
import { insertIntoTasksArtefactsPsevdotaskRfd } from './sql/018_tasks_artefacts_insert_psevdotask_rfd'
import { correctMonitoringArtefactLabelsSql } from './sql/018_correct_monitoring_artefact_labels'
import {
  repairRequestClosureArtefactsInSumSql,
  repairRequestClosureArtefactsInMrmSql
} from './sql/019_repair_request_closure_artefacts'
import { createArtefactHistorySourceSql } from './sql/020_create_artefact_history_source'
import { backfillArtefactSyncCutoverSql } from './sql/021_backfill_artefact_sync_cutover'
import { fixValidationHistorySourceToMrmSql } from './sql/022_fix_validation_history_source_to_mrm'
import { fixSumRuleAttributesToMatchingTypeSql } from './sql/023_fix_sum_rule_attributes_to_matching_type'
import { backfillArtefactSyncCutoverAnyCreatorSql } from './sql/024_backfill_artefact_sync_cutover_any_creator'
import { backfillUsageConfirmationDesyncInMrmSql } from './sql/020_backfill_usage_confirmation_desync'
import {
  clearEpic04Artefacts08102026InSumSql,
  clearEpic04Artefacts08102026InMrmSql
} from './sql/021_clear_epic_04_artefacts_08102026'

import { applyModelStateCorrections08102026Sql } from './sql/022_apply_model_state_corrections_08102026'
import {
  clearAdditionalModelArtefacts13102026InSumSql,
  clearAdditionalModelArtefacts13102026InMrmSql
} from './sql/023_clear_additional_model_artefacts_13102026'
import { correctBpmnInstancesSql20102026 } from './sql/024_correct_bpmn_instances_20102026'

import {
  addAiPartnershipsDsStreamInMrmSql,
  addAiPartnershipsDsStreamInSumSql
} from './sql/022_add_ai_partnerships_ds_stream'
import { fixDsStreamSingleSelectSql } from './sql/023_fix_ds_stream_single_select'
import {
  migrateDsStreamPartnershipsToAiRndInMrmSql,
  migrateDsStreamPartnershipsToAiRndInSumSql
} from './sql/024_migrate_ds_stream_partnerships_to_ai_rnd'

import {
  clearModelClosureArtefacts20102026InSumSql,
  clearModelClosureArtefacts20102026InMrmSql
} from './sql/025_clear_model_closure_artefacts_20102026'
import { LoggerService } from 'src/system/logger/logger.service'
import { MrmDatabaseService } from 'src/system/mrm-database/database.service'
import { SumDatabaseService } from 'src/system/sum-database/database.service'
import { applyModelStateCorrections26102026Sql } from './sql/027_apply_model_state_corrections_26102026'
import {
  correctIntroductionDates29102026InSumSql,
  correctIntroductionDatesAndDecisions29102026InMrmSql
} from './sql/028_correct_introduction_dates_and_implementation_decisions_29102026'
import { applyModelStateCorrections29102026Sql } from './sql/029_apply_model_state_corrections_29102026'
import {
  recalibrationModelMetadataInput,
  seedRecalibrationModelStatusesInSumSql
} from './sql/031_seed_recalibration_model_statuses'
import { repairDuplicateImplementationDecisions02112026InMrmSql } from './sql/030_repair_duplicate_implementation_decisions_02112026'
import { deactivateDuplicateModelIndicatorValuesSql } from './sql/031_deactivate_duplicate_model_indicator_values'
import { disableModelIndicatorEditingInSumSql } from './sql/032_disable_model_indicator_editing_in_sum'
import { correctBpmnInstancesSql22102026 } from './sql/026_correct_bpmn_instances_22102026'
import { addDigitalAssistantAndPersonalDataArtefactsInSumSql } from './sql/031_add_digital_assistant_and_personal_data_artefacts'
import { addDigitalAssistantAndPersonalDataArtefactsInMrmSql } from './sql/032_add_digital_assistant_and_personal_data_artefacts_mrms'
import { addDigitalAssistantAndPersonalDataToDadmTemplateSql } from './sql/033_add_digital_assistant_and_personal_data_to_dadm_template'
import { backfillAssessmentValueIdsInMrmSql } from './sql/032_backfill_assessment_value_ids'
import {
  clearModelIntroductionDateInSumSql,
  clearModelIntroductionDateInMrmSql
} from './sql/033_clear_model_introduction_date'
import {
  clearRequest17112026ArtefactsInSumSql,
  clearRequest17112026ArtefactsInMrmSql
} from './sql/034_clear_request_17112026_artefacts'
import { backfillDevelopingReportFromAnalizeTextInSumSql } from './sql/035_backfill_developing_report_from_analize_text'
import {
  addTzsprdsBusinessCustomerDepartmentsInSumSql,
  addTzsprdsBusinessCustomerDepartmentsInMrmSql
} from './sql/037_add_tzsprds_business_customer_departments'
import { grantValidatorDevelopingReportSumRmSql } from './sql/038_grant_validator_developing_report_sum_rm'
import { addDigitalAssistantHistorySourceSql } from './sql/039_add_digital_assistant_history_source'
import { developingReportHistorySourceSql } from './sql/040_developing_report_history_source'
import { restoreDevelopingReportSumHistorySql } from './sql/041_restore_developing_report_sum_history'
import { backfillModelVersionFromHistory23112026InMrmSql } from './sql/035_backfill_model_version_23112026'
import { loadProjectRef23112026InSumSql } from './sql/036_load_project_ref_23112026'
import { applyModelStateCorrections05112026Sql } from './sql/040_apply_model_state_corrections_05112026'
import {
  clearReleaseDate041InSumSql,
  clearReleaseDate041InMrmSql
} from './sql/041_clear_model_introduction_date'
import { resetRecalcAttemptsAfterCorrectionsSql } from './sql/043_reset_all_model_recalc_attempts'
import {
  updateStreamInSumSql,
  updateStreamInMrmSql
} from './sql/044_update_ds_stream_ai_partnerships'
import { restoreBpmnInstanceAfterRollbackSql } from './sql/045_restore_bpmn_instance_after_rollback'
import {
  artefactsTeamsUpdateSumSql06112026,
  artefactsTeamsUpdateMrmSql06112026
} from './sql/031_artefacts_teams_update_06112026'
import { overrides09122026 } from './sql/046_overrides_09122026'
import { clearAttributes09122026 } from './sql/047_clear_attributes_09122026'
import { correctBpmnInstancesSql02122026 } from './sql/038_correct_bpmn_instances_02122026'
import { alterArtefactsAddIsRequiredFlg } from './sql/046_alter_artefacts_add_is_required'
import {
  closeDsStream09122026InMrmSql,
  updateDsStream09122026InSumSql
} from './sql/046_adjust_ds_stream_09122026'
import { clearAttributes14122026 } from './sql/048_clear_attributes_14122026'

type Migration = {
  id: string
  sql: string
  mrmInput?: {
    sql: string
    values: string[][]
  }
}

type MigrationDatabase = {
  withClient<T>(handler: (client: PoolClient) => Promise<T>): Promise<T>
}

type MigrationTarget = 'SUM' | 'SUM-RM'

type MigrationLedgerRow = {
  checksum_sha256: string
  status: 'started' | 'succeeded' | 'failed'
}

const SUM_MIGRATIONS: Migration[] = [
  {
    id: '001_correct_model_stages_and_statuses',
    sql: correctModelStagesAndStatusesSql
  },
  {
    id: '002_set_validation_report_approve_date_type',
    sql: setValidationReportApproveDateTypeSql
  },
  {
    id: '003_reset_stuck_model_archiving',
    sql: resetStuckModelArchivingSql
  },
  {
    id: '004_clear_release_and_epic_artefacts',
    sql: clearReleaseAndEpicArtefactsInSumSql
  },
  {
    id: '005_enable_implementation_doc_set_file_editing',
    sql: enableImplementationDocSetFileEditingSql
  },
  {
    id: '006_clear_introduction_date_artefact',
    sql: clearIntroductionDateArtefactInSumSql
  },
  {
    id: '007_enable_implementation_doc_set_file_editing_with_null',
    sql: enableImplementationDocSetFileEditingWithNullSql
  },
  {
    id: '008_correct_bpmn_instances',
    sql: correctBpmnInstancesSql
  },
  {
    id: '010_clear_model_epic_12_artefacts',
    sql: clearModelEpic12ArtefactsInSumSql
  },
  {
    id: '011_apply_model_state_corrections_1661',
    sql: applyModelStateCorrections1661Sql
  },
  {
    id: '012_reset_all_model_recalc_attempts',
    sql: resetAllModelRecalcAttemptsSql
  },
  {
    id: '013_correct_model_names',
    sql: correctModelNamesInSumSql
  },
  {
    id: '014_clear_implementation_validity_in_sum',
    sql: clearImplementationValidityInSumSql
  },
  {
    id: '015_apply_model_state_corrections_21092026',
    sql: applyModelStateCorrections21092026Sql
  },
  {
    id: '016_clear_model_decommission_date',
    sql: clearModelDecommissionDateInSumSql
  },
  {
    id: '017_clear_request_closure_artefacts_24092026',
    sql: clearRequestClosureArtefactsInSumSql
  },
  {
    id: '018_tasks_artefacts_insert_psevdotask_rfd',
    sql: insertIntoTasksArtefactsPsevdotaskRfd
  },
  {
    id: '019_repair_request_closure_artefacts',
    sql: repairRequestClosureArtefactsInSumSql
  },
  {
    id: '021_clear_epic_04_artefacts_08102026',
    sql: clearEpic04Artefacts08102026InSumSql
  },
  {
    id: '022_apply_model_state_corrections_08102026',
    sql: applyModelStateCorrections08102026Sql
  },
  {
    id: '022_add_ai_partnerships_ds_stream',
    sql: addAiPartnershipsDsStreamInSumSql
  },
  {
    id: '023_clear_additional_model_artefacts_13102026',
    sql: clearAdditionalModelArtefacts13102026InSumSql
  },
  {
    id: '024_correct_bpmn_instances',
    sql: correctBpmnInstancesSql20102026
  },
  {
    id: '024_migrate_ds_stream_partnerships_to_ai_rnd',
    sql: migrateDsStreamPartnershipsToAiRndInSumSql
  },
  {
    id: '025_clear_model_closure_artefacts_20102026',
    sql: clearModelClosureArtefacts20102026InSumSql
  },
  {
    id: '026_correct_bpmn_instances',
    sql: correctBpmnInstancesSql22102026
  },
  {
    id: '027_apply_model_state_corrections_26102026',
    sql: applyModelStateCorrections26102026Sql
  },
  {
    id: '028_correct_introduction_dates_and_implementation_decisions_29102026',
    sql: correctIntroductionDates29102026InSumSql
  },
  {
    id: '029_apply_model_state_corrections_29102026',
    sql: applyModelStateCorrections29102026Sql
  },
  {
    id: '031_add_digital_assistant_and_personal_data_artefacts',
    sql: addDigitalAssistantAndPersonalDataArtefactsInSumSql
  },
  {
    id: '031_seed_recalibration_model_statuses',
    sql: seedRecalibrationModelStatusesInSumSql,
    mrmInput: recalibrationModelMetadataInput
  },
  {
    id: '033_clear_model_introduction_date',
    sql: clearModelIntroductionDateInSumSql
  },
  {
    id: '034_clear_request_17112026_artefacts',
    sql: clearRequest17112026ArtefactsInSumSql
  },
  {
    id: '035_backfill_developing_report_from_analize_text',
    sql: backfillDevelopingReportFromAnalizeTextInSumSql
  },
  {
    id: '037_add_tzsprds_business_customer_departments',
    sql: addTzsprdsBusinessCustomerDepartmentsInSumSql
  },
  {
    id: '032_disable_model_indicator_editing_in_sum',
    sql: disableModelIndicatorEditingInSumSql
  },
  {
    id: '036_load_project_ref_23112026',
    sql: loadProjectRef23112026InSumSql
  },
  {
    id: '040_apply_model_state_corrections_05112026',
    sql: applyModelStateCorrections05112026Sql
  },
  {
    id: '041_clear_model_introduction_date',
    sql: clearReleaseDate041InSumSql
  },
  {
    id: '043_reset_all_model_recalc_attempts',
    sql: resetRecalcAttemptsAfterCorrectionsSql
  },
  {
    id: '044_update_ds_stream_ai_partnerships',
    sql: updateStreamInSumSql
  },
  {
    id: '045_restore_bpmn_instance_after_rollback',
    sql: restoreBpmnInstanceAfterRollbackSql
  },
  {
    id: '031_artefacts_teams_update_06112026',
    sql: artefactsTeamsUpdateSumSql06112026
  },
  {
    id: '046_overrides_09122026',
    sql: overrides09122026
  },
  {
    id: '047_clear_attributes_09122026',
    sql: clearAttributes09122026
  },
  {
    id: '038_correct_bpmn_instances_02122026',
    sql: correctBpmnInstancesSql02122026
  },
  {
    id: '046_alter_artefacts_add_is_required',
    sql: alterArtefactsAddIsRequiredFlg
  },
  {
    id: '046_adjust_ds_stream_09122026',
    sql: updateDsStream09122026InSumSql
  }
]

const MRM_MIGRATIONS: Migration[] = [
  {
    id: '004_clear_release_and_epic_artefacts',
    sql: clearReleaseAndEpicArtefactsInMrmSql
  },
  {
    id: '006_clear_introduction_date_artefact',
    sql: clearIntroductionDateArtefactInMrmSql
  },
  {
    id: '007_restrict_mipm_artefact_roles',
    sql: restrictMipmArtefactRolesSql
  },
  {
    id: '009_clear_implementation_validity',
    sql: clearImplementationValidityInMrmSql
  },
  {
    id: '010_clear_model_epic_12_artefacts',
    sql: clearModelEpic12ArtefactsInMrmSql
  },
  {
    id: '013_correct_model_names',
    sql: correctModelNamesInMrmSql
  },
  {
    id: '016_clear_model_decommission_date',
    sql: clearModelDecommissionDateInMrmSql
  },
  {
    id: '017_clear_request_closure_artefacts_24092026',
    sql: clearRequestClosureArtefactsInMrmSql
  },
  {
    id: '018_correct_monitoring_artefact_labels',
    sql: correctMonitoringArtefactLabelsSql
  },
  {
    id: '019_repair_request_closure_artefacts',
    sql: repairRequestClosureArtefactsInMrmSql
  },
  {
    id: '020_backfill_usage_confirmation_desync',
    sql: backfillUsageConfirmationDesyncInMrmSql
  },
  {
    id: '021_clear_epic_04_artefacts_08102026',
    sql: clearEpic04Artefacts08102026InMrmSql
  },
  {
    id: '022_add_ai_partnerships_ds_stream',
    sql: addAiPartnershipsDsStreamInMrmSql
  },
  {
    id: '023_clear_additional_model_artefacts_13102026',
    sql: clearAdditionalModelArtefacts13102026InMrmSql
  },
  {
    id: '023_fix_ds_stream_single_select',
    sql: fixDsStreamSingleSelectSql
  },
  {
    id: '024_migrate_ds_stream_partnerships_to_ai_rnd',
    sql: migrateDsStreamPartnershipsToAiRndInMrmSql
  },
  {
    id: '025_clear_model_closure_artefacts_20102026',
    sql: clearModelClosureArtefacts20102026InMrmSql
  },
  {
    id: '028_correct_introduction_dates_and_implementation_decisions_29102026',
    sql: correctIntroductionDatesAndDecisions29102026InMrmSql
  },
  {
    id: '030_repair_duplicate_implementation_decisions_02112026',
    sql: repairDuplicateImplementationDecisions02112026InMrmSql
  },
  {
    id: '032_add_digital_assistant_and_personal_data_artefacts_mrms',
    sql: addDigitalAssistantAndPersonalDataArtefactsInMrmSql
  },
  {
    id: '033_add_digital_assistant_and_personal_data_to_dadm_template',
    sql: addDigitalAssistantAndPersonalDataToDadmTemplateSql
  },
  {
    id: '032_backfill_assessment_value_ids',
    sql: backfillAssessmentValueIdsInMrmSql
  },
  {
    id: '033_clear_model_introduction_date',
    sql: clearModelIntroductionDateInMrmSql
  },
  {
    id: '034_clear_request_17112026_artefacts',
    sql: clearRequest17112026ArtefactsInMrmSql
  },
  {
    id: '020_create_artefact_history_source',
    sql: createArtefactHistorySourceSql
  },
  {
    id: '021_backfill_artefact_sync_cutover',
    sql: backfillArtefactSyncCutoverSql
  },
  {
    id: '022_fix_validation_history_source_to_mrm',
    sql: fixValidationHistorySourceToMrmSql
  },
  {
    id: '023_fix_sum_rule_attributes_to_matching_type',
    sql: fixSumRuleAttributesToMatchingTypeSql
  },
  {
    id: '024_backfill_artefact_sync_cutover_any_creator',
    sql: backfillArtefactSyncCutoverAnyCreatorSql
  },
  {
    id: '037_add_tzsprds_business_customer_departments',
    sql: addTzsprdsBusinessCustomerDepartmentsInMrmSql
  },
  {
    id: '038_grant_validator_developing_report_sum_rm',
    sql: grantValidatorDevelopingReportSumRmSql
  },
  {
    id: '039_add_digital_assistant_history_source',
    sql: addDigitalAssistantHistorySourceSql
  },
  {
    id: '040_developing_report_history_source',
    sql: developingReportHistorySourceSql
  },
  {
    id: '041_restore_developing_report_sum_history',
    sql: restoreDevelopingReportSumHistorySql
  },
  {
    id: '035_backfill_model_version_23112026',
    sql: backfillModelVersionFromHistory23112026InMrmSql
  },
  {
    id: '031_deactivate_duplicate_model_indicator_values',
    sql: deactivateDuplicateModelIndicatorValuesSql
  },
  {
    id: '041_clear_model_introduction_date',
    sql: clearReleaseDate041InMrmSql
  },
  {
    id: '044_update_ds_stream_ai_partnerships',
    sql: updateStreamInMrmSql
  },
  {
    id: '031_artefacts_teams_update_06112026',
    sql: artefactsTeamsUpdateMrmSql06112026
  },
  {
    id: '046_adjust_ds_stream_09122026',
    sql: closeDsStream09122026InMrmSql
  },
  {
    id: '048_clear_attributes_14122026',
    sql: clearAttributes14122026
  }
]

const ADVISORY_LOCK_NAMESPACE = 1404
const ADVISORY_LOCK_ID = 1


@Injectable()
export class StartupSqlMigrationService {
  constructor(
    private readonly sumDatabase: SumDatabaseService,
    private readonly mrmDatabase: MrmDatabaseService,
    private readonly logger: LoggerService
  ) {}

  async run(): Promise<void> {
    const targets: Array<{
      name: MigrationTarget
      database: MigrationDatabase
      migrations: Migration[]
    }> = [
      {
        name: 'SUM',
        database: this.sumDatabase,
        migrations: SUM_MIGRATIONS
      },
      {
        name: 'SUM-RM',
        database: this.mrmDatabase,
        migrations: MRM_MIGRATIONS
      }
    ]

    for (const target of targets) {
      try {
        await this.runForTarget(
          target.name,
          target.database,
          target.migrations
        )
      } catch (error) {
        this.logger.errorMessage(
          `${target.name} startup migration subsystem failed; application startup will continue`,
          `ОшибкаМигратора${this.targetEventSuffix(target.name)}`,
          this.toError(error),
          { target_database: target.name }
        )
      }
    }
  }

  private async runForTarget(
    target: MigrationTarget,
    database: MigrationDatabase,
    targetMigrations: Migration[]
  ): Promise<void> {
    const migrations = targetMigrations.map((migration) => {
      const hash = createHash('sha256').update(migration.sql)
      if (migration.mrmInput) {
        hash.update(JSON.stringify(migration.mrmInput))
      }
      return { ...migration, checksum: hash.digest('hex') }
    })

    await database.withClient(async (client) => {
      let lockAcquired = false
      const noticeHandler = (
        notice: Error & { code?: string; severity?: string }
      ) => {
        if (notice.severity !== 'WARNING') {
          return
        }

        this.logger.warnMessage(
          `PostgreSQL notice during ${target} startup migration`,
          `ПредупреждениеМигратора${this.targetEventSuffix(target)}`,
          {
            code: notice.code,
            severity: notice.severity,
            message: notice.message,
            target_database: target
          }
        )
      }

      client.on('notice', noticeHandler)

      try {
        const lockResult = await client.query(
          'SELECT pg_try_advisory_lock($1, $2) AS lock_acquired',
          [ADVISORY_LOCK_NAMESPACE, ADVISORY_LOCK_ID]
        )
        const lockRow = lockResult.rows[0] as
          | { lock_acquired?: boolean }
          | undefined
        lockAcquired = lockRow?.lock_acquired === true

        if (!lockAcquired) {
          this.logger.warnMessage(
            `${target} startup migration skipped because another instance holds the advisory lock`,
            `Мигратор${this.targetEventSuffix(target)}УжеЗапущен`,
            { target_database: target }
          )
          return
        }

        for (const migration of migrations) {
          await this.runOnce(client, migration, target)
        }
      } finally {
        if (lockAcquired) {
          try {
            await client.query('SELECT pg_advisory_unlock($1, $2)', [
              ADVISORY_LOCK_NAMESPACE,
              ADVISORY_LOCK_ID
            ])
          } catch (error) {
            this.logger.errorMessage(
              `Unable to release ${target} startup migration advisory lock`,
              `ОшибкаОсвобожденияБлокировкиМигратора${this.targetEventSuffix(target)}`,
              this.toError(error),
              { target_database: target }
            )
          }
        }

        client.removeListener('notice', noticeHandler)
      }
    })
  }

  private async runOnce(
    client: PoolClient,
    migration: Migration & { sql: string; checksum: string },
    target: MigrationTarget
  ): Promise<void> {
    const startedAt = Date.now()
    const claimed = await this.claimAttempt(client, migration, target)

    if (!claimed) {
      return
    }

    this.logger.sys(`${target} startup migration attempt registered`, {
      migration_id: migration.id,
      checksum_sha256: migration.checksum,
      target_database: target
    })

    try {
      await client.query('BEGIN')
      if (migration.mrmInput) {
        const { sql, values } = migration.mrmInput
        const payload = await this.mrmDatabase.withClient(async (source) => {
          const result = await source.query<{ payload: string }>(sql, values)
          return result.rows[0].payload
        })
        // Параметр доступен только в текущей транзакции СУМ.
        await client.query(
          "SELECT set_config('mrms_migration.mrm_input', $1, true)",
          [payload]
        )
      }
      await client.query(migration.sql)

      const result = await client.query(
        `
          UPDATE mrms_startup_migrations
             SET status = 'succeeded',
                 finished_at = current_timestamp
           WHERE migration_id = $1
             AND status = 'started'
        `,
        [migration.id]
      )

      if (result.rowCount !== 1) {
        throw new Error(`Migration ledger row was not updated: ${migration.id}`)
      }

      await client.query('COMMIT')

      this.logger.sys(`${target} startup migration succeeded`, {
        migration_id: migration.id,
        checksum_sha256: migration.checksum,
        target_database: target,
        duration_ms: Date.now() - startedAt
      })
    } catch (error) {
      await this.rollback(client, migration.id, target)
      await this.markFailed(client, migration.id, target)

      const migrationError = this.toError(error)
      this.logger.errorMessage(
        `${target} startup migration failed; application startup will continue`,
        `ОшибкаВыполненияМиграции${this.targetEventSuffix(target)}`,
        migrationError,
        {
          migration_id: migration.id,
          checksum_sha256: migration.checksum,
          target_database: target,
          sql_state: this.getSqlState(error),
          duration_ms: Date.now() - startedAt
        }
      )
    }
  }

  private async claimAttempt(
    client: PoolClient,
    migration: Migration & { checksum: string },
    target: MigrationTarget
  ): Promise<boolean> {
    await client.query('BEGIN')

    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS mrms_startup_migrations (
          migration_id varchar(255) PRIMARY KEY,
          checksum_sha256 char(64) NOT NULL,
          status varchar(16) NOT NULL
            CHECK (status IN ('started', 'succeeded', 'failed')),
          started_at timestamptz NOT NULL DEFAULT current_timestamp,
          finished_at timestamptz NULL
        )
      `)

      const inserted = await client.query(
        `
          INSERT INTO mrms_startup_migrations (
            migration_id,
            checksum_sha256,
            status
          )
          VALUES ($1, $2, 'started')
          ON CONFLICT (migration_id) DO NOTHING
          RETURNING migration_id
        `,
        [migration.id, migration.checksum]
      )

      if (inserted.rowCount === 1) {
        await client.query('COMMIT')
        return true
      }

      const existing = await client.query(
        `
          SELECT checksum_sha256, status
            FROM mrms_startup_migrations
           WHERE migration_id = $1
        `,
        [migration.id]
      )

      await client.query('COMMIT')

      const row = existing.rows[0] as MigrationLedgerRow | undefined
      if (row && row.checksum_sha256 !== migration.checksum) {
        this.logger.errorMessage(
          `${target} startup migration was modified after its attempt; execution skipped`,
          `ИзмененаОбработаннаяМиграция${this.targetEventSuffix(target)}`,
          null,
          {
            migration_id: migration.id,
            stored_checksum_sha256: row.checksum_sha256,
            current_checksum_sha256: migration.checksum,
            stored_status: row.status,
            target_database: target
          }
        )
      } else {
        this.logger.sys(
          `${target} startup migration skipped: already processed`,
          {
            migration_id: migration.id,
            checksum_sha256: migration.checksum,
            stored_status: row?.status,
            target_database: target
          }
        )
      }

      return false
    } catch (error) {
      await this.rollback(client, migration.id, target)
      throw error
    }
  }

  private async markFailed(
    client: PoolClient,
    migrationId: string,
    target: MigrationTarget
  ) {
    try {
      await client.query(
        `
          UPDATE mrms_startup_migrations
             SET status = 'failed',
                 finished_at = current_timestamp
           WHERE migration_id = $1
             AND status = 'started'
        `,
        [migrationId]
      )
    } catch (error) {
      this.logger.errorMessage(
        `Unable to mark ${target} startup migration as failed`,
        `ОшибкаОбновленияЖурналаМигратора${this.targetEventSuffix(target)}`,
        this.toError(error),
        { migration_id: migrationId, target_database: target }
      )
    }
  }

  private async rollback(
    client: PoolClient,
    migrationId: string,
    target: MigrationTarget
  ) {
    try {
      await client.query('ROLLBACK')
    } catch (error) {
      this.logger.errorMessage(
        `Unable to rollback ${target} startup migration transaction`,
        `ОшибкаОткатаМиграции${this.targetEventSuffix(target)}`,
        this.toError(error),
        { migration_id: migrationId, target_database: target }
      )
    }
  }

  private targetEventSuffix(target: MigrationTarget): string {
    return target === 'SUM' ? 'СУМ' : 'СУМРМ'
  }

  private toError(error: unknown): Error {
    return error instanceof Error ? error : new Error(String(error))
  }

  private getSqlState(error: unknown): string | undefined {
    if (typeof error !== 'object' || error === null || !('code' in error)) {
      return undefined
    }

    return String((error as { code?: unknown }).code || '') || undefined
  }
}
