import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCounterpartySanctions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    counterpartyName: {
      displayName: 'CounterpartyName';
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
    creditClearancePassed: {
      displayName: 'CreditClearancePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    diligenceDate: {
      displayName: 'DiligenceDate';
      multiplicity: false;
      nullable: true;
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
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionsScreeningPassed: {
      displayName: 'SanctionsScreeningPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Run sanctions screening against a counterparty and update screening result.
   */
  export interface Params {
    readonly counterpartyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditClearancePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly diligenceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly sanctionsScreeningPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run sanctions screening against a counterparty and update screening result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCounterpartySanctions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCounterpartySanctions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run sanctions screening against a counterparty and update screening result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} counterpartyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [creditClearancePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [diligenceDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"boolean">} sanctionsScreeningPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenCounterpartySanctions extends ActionDefinition<screenCounterpartySanctions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCounterpartySanctions';
    description: 'Run sanctions screening against a counterparty and update screening result.';
    displayName: 'Screen Counterparty Sanctions';
    modifiedEntities: {
      CounterpartyDiligence: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCounterpartySanctions.ParamsDefinition;
    rid: 'ri.action.screen-counterparty-sanctions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-counterparty-sanctions';

    signatures: screenCounterpartySanctions.Signatures;
  };
  apiName: 'screenCounterpartySanctions';
  type: 'action';
  unsanitizedApiName: 'screen-counterparty-sanctions';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCounterpartySanctions: screenCounterpartySanctions = {
  apiName: 'screenCounterpartySanctions',
  type: 'action',
  unsanitizedApiName: 'screen-counterparty-sanctions',
  osdkMetadata: $osdkMetadata,
};
