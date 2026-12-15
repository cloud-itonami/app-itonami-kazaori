import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmergencySupplyDispatch } from './EmergencySupplyDispatch.js';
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

export namespace EmergencyCarveOutLog {
  export type PropertyKeys =
    | 'authorizedAt'
    | 'authorizedBy'
    | 'carveOutId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryTimestamp'
    | 'governanceStatus'
    | 'isActive'
    | 'scopeDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carveOutLogs: EmergencySupplyDispatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorizedAt'
     */
    readonly authorizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorizedBy'
     */
    readonly authorizedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CarveOutId'
     */
    readonly carveOutId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExpiryTimestamp'
     */
    readonly expiryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeDescription'
     */
    readonly scopeDescription: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmergencyCarveOutLog, EmergencyCarveOutLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmergencyCarveOutLog.Props = keyof EmergencyCarveOutLog.Props,
  > = $Osdk.Instance<EmergencyCarveOutLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmergencyCarveOutLog.Props = keyof EmergencyCarveOutLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmergencyCarveOutLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmergencyCarveOutLog';
  primaryKeyApiName: 'carveOutId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmergencyCarveOutLog.ObjectSet;
    props: EmergencyCarveOutLog.Props;
    linksType: EmergencyCarveOutLog.Links;
    strictProps: EmergencyCarveOutLog.StrictProps;
    requiredProps: 'carveOutId';
    apiName: 'EmergencyCarveOutLog';
    description: 'An audit log recording emergency carve-out authorizations that bypass standard gates under declared emergency conditions.';
    displayName: 'Emergency Carve-Out Log';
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
      carveOutLogs: $ObjectMetadata.Link<EmergencySupplyDispatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'carveOutId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorizedAt'
       */
      authorizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorizedBy'
       */
      authorizedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarveOutId'
       */
      carveOutId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExpiryTimestamp'
       */
      expiryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeDescription'
       */
      scopeDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmergencyCarveOutLog';
    status: 'ACTIVE';
    titleProperty: 'carveOutId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmergencyCarveOutLog = {
  type: 'object',
  apiName: 'EmergencyCarveOutLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'carveOutId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmergencyCarveOutLog',
  },
} satisfies EmergencyCarveOutLog & { internalDoNotUseMetadata: { rid: string } } as EmergencyCarveOutLog;
