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

export namespace SilentKazaoriReview {
  export type PropertyKeys =
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingsSummary'
    | 'gatesPassed'
    | 'governanceStatus'
    | 'reviewDate'
    | 'reviewerRole'
    | 'reviewId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewRecords: EmergencyDeclaration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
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
     *   display name: 'FindingsSummary'
     */
    readonly findingsSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GatesPassed'
     */
    readonly gatesPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewDate'
     */
    readonly reviewDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerRole'
     */
    readonly reviewerRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<SilentKazaoriReview, SilentKazaoriReview.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilentKazaoriReview.Props = keyof SilentKazaoriReview.Props,
  > = $Osdk.Instance<SilentKazaoriReview, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilentKazaoriReview.Props = keyof SilentKazaoriReview.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SilentKazaoriReview extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SilentKazaoriReview';
  primaryKeyApiName: 'reviewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SilentKazaoriReview.ObjectSet;
    props: SilentKazaoriReview.Props;
    linksType: SilentKazaoriReview.Links;
    strictProps: SilentKazaoriReview.StrictProps;
    requiredProps: 'reviewId';
    apiName: 'SilentKazaoriReview';
    description: 'An internal governance review record that audits emergency actions for compliance with declaration gates, consent requirements, and Sphere/ICRC/IFRC standards.';
    displayName: 'Silent Kazaori Review';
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
      reviewRecords: $ObjectMetadata.Link<EmergencyDeclaration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reviewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FindingsSummary'
       */
      findingsSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GatesPassed'
       */
      gatesPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewDate'
       */
      reviewDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerRole'
       */
      reviewerRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.SilentKazaoriReview';
    status: 'ACTIVE';
    titleProperty: 'reviewId';
    type: 'object';
    visibility: undefined;
  };
}

export const SilentKazaoriReview = {
  type: 'object',
  apiName: 'SilentKazaoriReview',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reviewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SilentKazaoriReview',
  },
} satisfies SilentKazaoriReview & { internalDoNotUseMetadata: { rid: string } } as SilentKazaoriReview;
