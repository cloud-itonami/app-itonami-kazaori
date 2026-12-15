import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDamageAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentNotes: {
      displayName: 'AssessmentNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationId: {
      displayName: 'DeclarationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedCasualties: {
      displayName: 'EstimatedCasualties';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    infrastructureLossRatio: {
      displayName: 'InfrastructureLossRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralDamageCount: {
      displayName: 'StructuralDamageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a structured damage assessment report linked to a triggering emergency declaration.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCasualties: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly infrastructureLossRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly structuralDamageCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a structured damage assessment report linked to a triggering emergency declaration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDamageAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDamageAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a structured damage assessment report linked to a triggering emergency declaration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} [assessmentNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declarationId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedCasualties
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [infrastructureLossRatio]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"integer">} structuralDamageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDamageAssessment extends ActionDefinition<fileDamageAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDamageAssessment';
    description: 'Submits a structured damage assessment report linked to a triggering emergency declaration.';
    displayName: 'File Damage Assessment';
    modifiedEntities: {
      DamageAssessmentReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDamageAssessment.ParamsDefinition;
    rid: 'ri.action.file-damage-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-damage-assessment';

    signatures: fileDamageAssessment.Signatures;
  };
  apiName: 'fileDamageAssessment';
  type: 'action';
  unsanitizedApiName: 'file-damage-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDamageAssessment: fileDamageAssessment = {
  apiName: 'fileDamageAssessment',
  type: 'action',
  unsanitizedApiName: 'file-damage-assessment',
  osdkMetadata: $osdkMetadata,
};
