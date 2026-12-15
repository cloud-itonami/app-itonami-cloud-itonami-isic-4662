import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MetalOrder } from './MetalOrder.js';
import type { InvoiceSettlement } from './InvoiceSettlement.js';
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

export namespace BulkDispatch {
  export type PropertyKeys =
    | 'createdAt'
    | 'destinationFacility'
    | 'dispatchComplete'
    | 'dispatchDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'tonnesShipped'
    | 'transportMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly order: $SingleLinkAccessor<MetalOrder>;
    readonly settlementRecords: InvoiceSettlement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationFacility'
     */
    readonly destinationFacility: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchComplete'
     */
    readonly dispatchComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchDate'
     */
    readonly dispatchDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'TonnesShipped'
     */
    readonly tonnesShipped: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransportMode'
     */
    readonly transportMode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BulkDispatch, BulkDispatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BulkDispatch.Props = keyof BulkDispatch.Props,
  > = $Osdk.Instance<BulkDispatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BulkDispatch.Props = keyof BulkDispatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BulkDispatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BulkDispatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BulkDispatch.ObjectSet;
    props: BulkDispatch.Props;
    linksType: BulkDispatch.Links;
    strictProps: BulkDispatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BulkDispatch';
    description: 'Dispatch record for bulk metal or ore shipment from warehouse to counterparty.';
    displayName: 'Bulk Dispatch Record';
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
      order: $ObjectMetadata.Link<MetalOrder, false>;
      settlementRecords: $ObjectMetadata.Link<InvoiceSettlement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationFacility'
       */
      destinationFacility: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchComplete'
       */
      dispatchComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchDate'
       */
      dispatchDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'TonnesShipped'
       */
      tonnesShipped: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransportMode'
       */
      transportMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BulkDispatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BulkDispatch = {
  type: 'object',
  apiName: 'BulkDispatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BulkDispatch',
  },
} satisfies BulkDispatch & { internalDoNotUseMetadata: { rid: string } } as BulkDispatch;
