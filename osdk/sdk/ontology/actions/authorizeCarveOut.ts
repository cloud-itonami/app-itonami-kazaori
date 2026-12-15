import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeCarveOut {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizedAt: {
      displayName: 'AuthorizedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    authorizedBy: {
      displayName: 'AuthorizedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    carveOutId: {
      displayName: 'CarveOutId';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryTimestamp: {
      displayName: 'ExpiryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scopeDescription: {
      displayName: 'ScopeDescription';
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
   * Creates an emergency carve-out authorization that permits gated actions under declared emergency conditions.
   */
  export interface Params {
    readonly authorizedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly authorizedBy: ActionParam.PrimitiveType<'string'>;

    readonly carveOutId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scopeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an emergency carve-out authorization that permits gated actions under declared emergency conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeCarveOut.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeCarveOut.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an emergency carve-out authorization that permits gated actions under declared emergency conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} authorizedAt
 * @param {ActionParam.PrimitiveType<"string">} authorizedBy
 * @param {ActionParam.PrimitiveType<"string">} carveOutId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} scopeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeCarveOut extends ActionDefinition<authorizeCarveOut.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeCarveOut';
    description: 'Creates an emergency carve-out authorization that permits gated actions under declared emergency conditions.';
    displayName: 'Authorize Emergency Carve-Out';
    modifiedEntities: {
      EmergencyCarveOutLog: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeCarveOut.ParamsDefinition;
    rid: 'ri.action.authorize-carve-out';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-carve-out';

    signatures: authorizeCarveOut.Signatures;
  };
  apiName: 'authorizeCarveOut';
  type: 'action';
  unsanitizedApiName: 'authorize-carve-out';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeCarveOut: authorizeCarveOut = {
  apiName: 'authorizeCarveOut',
  type: 'action',
  unsanitizedApiName: 'authorize-carve-out',
  osdkMetadata: $osdkMetadata,
};
