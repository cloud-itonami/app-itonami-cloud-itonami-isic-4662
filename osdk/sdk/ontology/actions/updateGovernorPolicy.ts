import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conflictMineralsPolicyActive: {
      displayName: 'ConflictMineralsPolicyActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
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
    enforcementLevel: {
      displayName: 'EnforcementLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sanctionsListVersion: {
      displayName: 'SanctionsListVersion';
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
   * Update the active governor policy set including sanctions list version and enforcement level.
   */
  export interface Params {
    readonly conflictMineralsPolicyActive: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly lastPolicyUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sanctionsListVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the active governor policy set including sanctions list version and enforcement level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the active governor policy set including sanctions list version and enforcement level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} conflictMineralsPolicyActive
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enforcementLevel]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPolicyUpdate]
 * @param {ActionParam.PrimitiveType<"string">} sanctionsListVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGovernorPolicy extends ActionDefinition<updateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGovernorPolicy';
    description: 'Update the active governor policy set including sanctions list version and enforcement level.';
    displayName: 'Update Governor Policy';
    modifiedEntities: {
      TradingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.update-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-governor-policy';

    signatures: updateGovernorPolicy.Signatures;
  };
  apiName: 'updateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'update-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGovernorPolicy: updateGovernorPolicy = {
  apiName: 'updateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'update-governor-policy',
  osdkMetadata: $osdkMetadata,
};
