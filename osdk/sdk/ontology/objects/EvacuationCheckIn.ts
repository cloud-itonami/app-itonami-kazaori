import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmergencyDeclaration } from './EmergencyDeclaration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EvacuationCheckIn {
  export type PropertyKeys =
    | 'checkInId'
    | 'checkInTime'
    | 'createdAt'
    | 'declarationId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'householdSize'
    | 'medicalNeedsFlag'
    | 'relocationTarget'
    | 'shelterStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly drivingDeclaration: $SingleLinkAccessor<EmergencyDeclaration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckInId'
     */
    readonly checkInId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckInTime'
     */
    readonly checkInTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclarationId'
     */
    readonly declarationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdSize'
     */
    readonly householdSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MedicalNeedsFlag'
     */
    readonly medicalNeedsFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelocationTarget'
     */
    readonly relocationTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShelterStatus'
     */
    readonly shelterStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EvacuationCheckIn, EvacuationCheckIn.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvacuationCheckIn.Props = keyof EvacuationCheckIn.Props,
  > = $Osdk.Instance<EvacuationCheckIn, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvacuationCheckIn.Props = keyof EvacuationCheckIn.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EvacuationCheckIn extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EvacuationCheckIn';
  primaryKeyApiName: 'checkInId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EvacuationCheckIn.ObjectSet;
    props: EvacuationCheckIn.Props;
    linksType: EvacuationCheckIn.Links;
    strictProps: EvacuationCheckIn.StrictProps;
    requiredProps: 'checkInId';
    apiName: 'EvacuationCheckIn';
    description: 'A record of an individual or household checking in during a mass evacuation event, tracking shelter status and well-being.';
    displayName: 'Evacuation Check-In';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      drivingDeclaration: $ObjectMetadata.Link<EmergencyDeclaration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkInId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckInId'
       */
      checkInId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInTime'
       */
      checkInTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclarationId'
       */
      declarationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdSize'
       */
      householdSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MedicalNeedsFlag'
       */
      medicalNeedsFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelocationTarget'
       */
      relocationTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShelterStatus'
       */
      shelterStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EvacuationCheckIn';
    status: 'ACTIVE';
    titleProperty: 'checkInId';
    type: 'object';
    visibility: undefined;
  };
}

export const EvacuationCheckIn = {
  type: 'object',
  apiName: 'EvacuationCheckIn',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkInId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EvacuationCheckIn',
  },
} satisfies EvacuationCheckIn & { internalDoNotUseMetadata: { rid: string } } as EvacuationCheckIn;
