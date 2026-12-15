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
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsSummary: {
      displayName: 'FindingsSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gatesPassed: {
      displayName: 'GatesPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerRole: {
      displayName: 'ReviewerRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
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
   * Initiates a governance review auditing emergency actions against declaration, consent, and standards compliance gates.
   */
  export interface Params {
    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly gatesPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a governance review auditing emergency actions against declaration, consent, and standards compliance gates.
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
 * Initiates a governance review auditing emergency actions against declaration, consent, and standards compliance gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingsSummary]
 * @param {ActionParam.PrimitiveType<"boolean">} gatesPassed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"string">} [reviewerRole]
 * @param {ActionParam.PrimitiveType<"string">} reviewId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSilentReview extends ActionDefinition<conductSilentReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSilentReview';
    description: 'Initiates a governance review auditing emergency actions against declaration, consent, and standards compliance gates.';
    displayName: 'Conduct Silent Kazaori Review';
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
