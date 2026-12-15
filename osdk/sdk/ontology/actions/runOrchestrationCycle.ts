import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runOrchestrationCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleStatus: {
      displayName: 'CycleStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cycleTimestamp: {
      displayName: 'CycleTimestamp';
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
    entriesProcessed: {
      displayName: 'EntriesProcessed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    evidenceCount: {
      displayName: 'EvidenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Initiate a new loop-jiten cycle that processes workspace entries in order and produces evidence statements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleStatus: ActionParam.PrimitiveType<'string'>;

    readonly cycleTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entriesProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly evidenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new loop-jiten cycle that processes workspace entries in order and produces evidence statements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runOrchestrationCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runOrchestrationCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new loop-jiten cycle that processes workspace entries in order and produces evidence statements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cycleStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} cycleTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} entriesProcessed
 * @param {ActionParam.PrimitiveType<"integer">} [evidenceCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runOrchestrationCycle extends ActionDefinition<runOrchestrationCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runOrchestrationCycle';
    description: 'Initiate a new loop-jiten cycle that processes workspace entries in order and produces evidence statements.';
    displayName: 'Run Orchestration Cycle';
    modifiedEntities: {
      CycleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: runOrchestrationCycle.ParamsDefinition;
    rid: 'ri.action.run-orchestration-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-orchestration-cycle';

    signatures: runOrchestrationCycle.Signatures;
  };
  apiName: 'runOrchestrationCycle';
  type: 'action';
  unsanitizedApiName: 'run-orchestration-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const runOrchestrationCycle: runOrchestrationCycle = {
  apiName: 'runOrchestrationCycle',
  type: 'action',
  unsanitizedApiName: 'run-orchestration-cycle',
  osdkMetadata: $osdkMetadata,
};
