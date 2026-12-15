import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEvacuationCheckIn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkInId: {
      displayName: 'CheckInId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkInTime: {
      displayName: 'CheckInTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    householdSize: {
      displayName: 'HouseholdSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    medicalNeedsFlag: {
      displayName: 'MedicalNeedsFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relocationTarget: {
      displayName: 'RelocationTarget';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shelterStatus: {
      displayName: 'ShelterStatus';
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
   * Logs a household or individual check-in during an active evacuation event.
   */
  export interface Params {
    readonly checkInId: ActionParam.PrimitiveType<'string'>;

    readonly checkInTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdSize: ActionParam.PrimitiveType<'integer'>;

    readonly medicalNeedsFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relocationTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly shelterStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a household or individual check-in during an active evacuation event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEvacuationCheckIn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEvacuationCheckIn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a household or individual check-in during an active evacuation event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkInId
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declarationId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} householdSize
 * @param {ActionParam.PrimitiveType<"boolean">} [medicalNeedsFlag]
 * @param {ActionParam.PrimitiveType<"string">} [relocationTarget]
 * @param {ActionParam.PrimitiveType<"string">} shelterStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEvacuationCheckIn extends ActionDefinition<recordEvacuationCheckIn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEvacuationCheckIn';
    description: 'Logs a household or individual check-in during an active evacuation event.';
    displayName: 'Record Evacuation Check-In';
    modifiedEntities: {
      EvacuationCheckIn: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEvacuationCheckIn.ParamsDefinition;
    rid: 'ri.action.record-evacuation-check-in';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-evacuation-check-in';

    signatures: recordEvacuationCheckIn.Signatures;
  };
  apiName: 'recordEvacuationCheckIn';
  type: 'action';
  unsanitizedApiName: 'record-evacuation-check-in';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEvacuationCheckIn: recordEvacuationCheckIn = {
  apiName: 'recordEvacuationCheckIn',
  type: 'action',
  unsanitizedApiName: 'record-evacuation-check-in',
  osdkMetadata: $osdkMetadata,
};
