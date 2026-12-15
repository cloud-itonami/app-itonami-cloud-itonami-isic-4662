import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleInvoicePayment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentDueDate: {
      displayName: 'PaymentDueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settled: {
      displayName: 'Settled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementDate: {
      displayName: 'SettlementDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAmountUsd: {
      displayName: 'TotalAmountUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record payment receipt and mark the invoice as settled.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly paymentDueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly settled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAmountUsd: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record payment receipt and mark the invoice as settled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleInvoicePayment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleInvoicePayment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record payment receipt and mark the invoice as settled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} paymentDueDate
 * @param {ActionParam.PrimitiveType<"boolean">} [settled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settlementDate]
 * @param {ActionParam.PrimitiveType<"double">} totalAmountUsd
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleInvoicePayment extends ActionDefinition<settleInvoicePayment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleInvoicePayment';
    description: 'Record payment receipt and mark the invoice as settled.';
    displayName: 'Settle Invoice Payment';
    modifiedEntities: {
      InvoiceSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleInvoicePayment.ParamsDefinition;
    rid: 'ri.action.settle-invoice-payment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-invoice-payment';

    signatures: settleInvoicePayment.Signatures;
  };
  apiName: 'settleInvoicePayment';
  type: 'action';
  unsanitizedApiName: 'settle-invoice-payment';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleInvoicePayment: settleInvoicePayment = {
  apiName: 'settleInvoicePayment',
  type: 'action',
  unsanitizedApiName: 'settle-invoice-payment',
  osdkMetadata: $osdkMetadata,
};
