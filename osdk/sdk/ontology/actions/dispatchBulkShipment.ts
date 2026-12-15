import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchBulkShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchComplete: {
      displayName: 'DispatchComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tonnesShipped: {
      displayName: 'TonnesShipped';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    transportMode: {
      displayName: 'TransportMode';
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
   * Create and confirm a bulk metal or ore dispatch record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly dispatchComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly dispatchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly tonnesShipped?: ActionParam.PrimitiveType<'double'> | null;

    readonly transportMode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and confirm a bulk metal or ore dispatch record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchBulkShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchBulkShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and confirm a bulk metal or ore dispatch record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} [dispatchComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [tonnesShipped]
 * @param {ActionParam.PrimitiveType<"string">} transportMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchBulkShipment extends ActionDefinition<dispatchBulkShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchBulkShipment';
    description: 'Create and confirm a bulk metal or ore dispatch record.';
    displayName: 'Dispatch Bulk Shipment';
    modifiedEntities: {
      BulkDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchBulkShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-bulk-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-bulk-shipment';

    signatures: dispatchBulkShipment.Signatures;
  };
  apiName: 'dispatchBulkShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-bulk-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchBulkShipment: dispatchBulkShipment = {
  apiName: 'dispatchBulkShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-bulk-shipment',
  osdkMetadata: $osdkMetadata,
};
