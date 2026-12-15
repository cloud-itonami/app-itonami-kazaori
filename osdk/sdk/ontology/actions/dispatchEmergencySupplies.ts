import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchEmergencySupplies {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carveOutApproved: {
      displayName: 'CarveOutApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    carveOutId: {
      displayName: 'CarveOutId';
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
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplyCategory: {
      displayName: 'SupplyCategory';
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
   * Initiates an emergency supply dispatch, requiring carve-out approval when bypassing standard gates.
   */
  export interface Params {
    readonly carveOutApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly carveOutId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly destinationRegion?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly supplyCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates an emergency supply dispatch, requiring carve-out approval when bypassing standard gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchEmergencySupplies.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchEmergencySupplies.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates an emergency supply dispatch, requiring carve-out approval when bypassing standard gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [carveOutApproved]
 * @param {ActionParam.PrimitiveType<"string">} [carveOutId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declarationId]
 * @param {ActionParam.PrimitiveType<"string">} [destinationRegion]
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} supplyCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchEmergencySupplies extends ActionDefinition<dispatchEmergencySupplies.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchEmergencySupplies';
    description: 'Initiates an emergency supply dispatch, requiring carve-out approval when bypassing standard gates.';
    displayName: 'Dispatch Emergency Supplies';
    modifiedEntities: {
      EmergencySupplyDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchEmergencySupplies.ParamsDefinition;
    rid: 'ri.action.dispatch-emergency-supplies';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-emergency-supplies';

    signatures: dispatchEmergencySupplies.Signatures;
  };
  apiName: 'dispatchEmergencySupplies';
  type: 'action';
  unsanitizedApiName: 'dispatch-emergency-supplies';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchEmergencySupplies: dispatchEmergencySupplies = {
  apiName: 'dispatchEmergencySupplies',
  type: 'action',
  unsanitizedApiName: 'dispatch-emergency-supplies',
  osdkMetadata: $osdkMetadata,
};
