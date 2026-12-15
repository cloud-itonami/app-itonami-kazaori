import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueEmergencyDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRegionCode: {
      displayName: 'AffectedRegionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    attestationRequired: {
      displayName: 'AttestationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: false;
      type: 'string';
    };
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    hazardType: {
      displayName: 'HazardType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Formally declares a disaster emergency, establishing the governance gate for all downstream emergency effects.
   */
  export interface Params {
    readonly affectedRegionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly attestationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationId: ActionParam.PrimitiveType<'string'>;

    readonly declaredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardType: ActionParam.PrimitiveType<'string'>;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally declares a disaster emergency, establishing the governance gate for all downstream emergency effects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueEmergencyDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueEmergencyDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally declares a disaster emergency, establishing the governance gate for all downstream emergency effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [affectedRegionCode]
 * @param {ActionParam.PrimitiveType<"boolean">} [attestationRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationId
 * @param {ActionParam.PrimitiveType<"timestamp">} declaredAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardType
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueEmergencyDeclaration extends ActionDefinition<issueEmergencyDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueEmergencyDeclaration';
    description: 'Formally declares a disaster emergency, establishing the governance gate for all downstream emergency effects.';
    displayName: 'Issue Emergency Declaration';
    modifiedEntities: {
      EmergencyDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: issueEmergencyDeclaration.ParamsDefinition;
    rid: 'ri.action.issue-emergency-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-emergency-declaration';

    signatures: issueEmergencyDeclaration.Signatures;
  };
  apiName: 'issueEmergencyDeclaration';
  type: 'action';
  unsanitizedApiName: 'issue-emergency-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueEmergencyDeclaration: issueEmergencyDeclaration = {
  apiName: 'issueEmergencyDeclaration',
  type: 'action',
  unsanitizedApiName: 'issue-emergency-declaration',
  osdkMetadata: $osdkMetadata,
};
