import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSilentReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsDigest: {
      displayName: 'FindingsDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewCompletedAt: {
      displayName: 'ReviewCompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerIdentity: {
      displayName: 'ReviewerIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewPassed: {
      displayName: 'ReviewPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewScope: {
      displayName: 'ReviewScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates and completes a governed silent review of emergency response artifacts without public disclosure.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewCompletedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerIdentity: ActionParam.PrimitiveType<'string'>;

    readonly reviewPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and completes a governed silent review of emergency response artifacts without public disclosure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSilentReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSilentReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and completes a governed silent review of emergency response artifacts without public disclosure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingsDigest]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewCompletedAt
 * @param {ActionParam.PrimitiveType<"string">} reviewerIdentity
 * @param {ActionParam.PrimitiveType<"boolean">} [reviewPassed]
 * @param {ActionParam.PrimitiveType<"string">} reviewScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSilentReview extends ActionDefinition<conductSilentReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSilentReview';
    description: 'Initiates and completes a governed silent review of emergency response artifacts without public disclosure.';
    displayName: 'Conduct Silent Review';
    modifiedEntities: {
      SilentKazaoriReview: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSilentReview.ParamsDefinition;
    rid: 'ri.action.conduct-silent-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-silent-review';

    signatures: conductSilentReview.Signatures;
  };
  apiName: 'conductSilentReview';
  type: 'action';
  unsanitizedApiName: 'conduct-silent-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSilentReview: conductSilentReview = {
  apiName: 'conductSilentReview',
  type: 'action',
  unsanitizedApiName: 'conduct-silent-review',
  osdkMetadata: $osdkMetadata,
};
