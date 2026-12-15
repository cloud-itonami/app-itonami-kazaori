import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DamageAssessmentReport } from './DamageAssessmentReport.js';
import type { EmergencySupplyDispatch } from './EmergencySupplyDispatch.js';
import type { EvacuationCheckIn } from './EvacuationCheckIn.js';
import type { SilentKazaoriReview } from './SilentKazaoriReview.js';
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

export namespace EmergencyDeclaration {
  export type PropertyKeys =
    | 'affectedRegionCode'
    | 'attestationRequired'
    | 'createdAt'
    | 'declarationId'
    | 'declaredAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardType'
    | 'reviewId'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessmentReports: DamageAssessmentReport.ObjectSet;
    readonly auditedDeclaration: $SingleLinkAccessor<SilentKazaoriReview>;
    readonly evacuationCheckIns: EvacuationCheckIn.ObjectSet;
    readonly supplyDispatches: EmergencySupplyDispatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedRegionCode'
     */
    readonly affectedRegionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttestationRequired'
     */
    readonly attestationRequired: $PropType['boolean'] | undefined;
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
    readonly declarationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeclaredAt'
     */
    readonly declaredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HazardType'
     */
    readonly hazardType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmergencyDeclaration, EmergencyDeclaration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmergencyDeclaration.Props = keyof EmergencyDeclaration.Props,
  > = $Osdk.Instance<EmergencyDeclaration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmergencyDeclaration.Props = keyof EmergencyDeclaration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmergencyDeclaration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmergencyDeclaration';
  primaryKeyApiName: 'declarationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmergencyDeclaration.ObjectSet;
    props: EmergencyDeclaration.Props;
    linksType: EmergencyDeclaration.Links;
    strictProps: EmergencyDeclaration.StrictProps;
    requiredProps: 'declarationId';
    apiName: 'EmergencyDeclaration';
    description: 'A formal declaration of a disaster emergency event (earthquake, typhoon, flood, wildfire, pandemic, power outage, water/food shortage, building damage, or mass evacuation) that gat';
    displayName: 'Emergency Declaration';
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
      assessmentReports: $ObjectMetadata.Link<DamageAssessmentReport, true>;
      auditedDeclaration: $ObjectMetadata.Link<SilentKazaoriReview, false>;
      evacuationCheckIns: $ObjectMetadata.Link<EvacuationCheckIn, true>;
      supplyDispatches: $ObjectMetadata.Link<EmergencySupplyDispatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'declarationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedRegionCode'
       */
      affectedRegionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestationRequired'
       */
      attestationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      declarationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredAt'
       */
      declaredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HazardType'
       */
      hazardType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.EmergencyDeclaration';
    status: 'ACTIVE';
    titleProperty: 'declarationId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmergencyDeclaration = {
  type: 'object',
  apiName: 'EmergencyDeclaration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'declarationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmergencyDeclaration',
  },
} satisfies EmergencyDeclaration & { internalDoNotUseMetadata: { rid: string } } as EmergencyDeclaration;
