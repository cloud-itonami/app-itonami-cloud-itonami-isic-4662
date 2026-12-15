import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyConflictMineralsProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainOfCustodyVerified: {
      displayName: 'ChainOfCustodyVerified';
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
    mineralType: {
      displayName: 'MineralType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originCountry: {
      displayName: 'OriginCountry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responsibleSourcingCertified: {
      displayName: 'ResponsibleSourcingCertified';
      multiplicity: false;
      nullable: true;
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Execute chain-of-custody verification for a conflict minerals sourcing record.
   */
  export interface Params {
    readonly chainOfCustodyVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mineralType: ActionParam.PrimitiveType<'string'>;

    readonly originCountry: ActionParam.PrimitiveType<'string'>;

    readonly responsibleSourcingCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute chain-of-custody verification for a conflict minerals sourcing record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyConflictMineralsProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyConflictMineralsProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute chain-of-custody verification for a conflict minerals sourcing record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} chainOfCustodyVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mineralType
 * @param {ActionParam.PrimitiveType<"string">} originCountry
 * @param {ActionParam.PrimitiveType<"boolean">} [responsibleSourcingCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationDate]
 */
export interface verifyConflictMineralsProvenance extends ActionDefinition<verifyConflictMineralsProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyConflictMineralsProvenance';
    description: 'Execute chain-of-custody verification for a conflict minerals sourcing record.';
    displayName: 'Verify Conflict Minerals Provenance';
    modifiedEntities: {
      ConflictMineralsProvenance: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyConflictMineralsProvenance.ParamsDefinition;
    rid: 'ri.action.verify-conflict-minerals-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-conflict-minerals-provenance';

    signatures: verifyConflictMineralsProvenance.Signatures;
  };
  apiName: 'verifyConflictMineralsProvenance';
  type: 'action';
  unsanitizedApiName: 'verify-conflict-minerals-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyConflictMineralsProvenance: verifyConflictMineralsProvenance = {
  apiName: 'verifyConflictMineralsProvenance',
  type: 'action',
  unsanitizedApiName: 'verify-conflict-minerals-provenance',
  osdkMetadata: $osdkMetadata,
};
