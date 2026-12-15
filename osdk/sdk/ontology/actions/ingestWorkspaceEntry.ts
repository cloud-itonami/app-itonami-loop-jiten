import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestWorkspaceEntry {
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
    entryTitle: {
      displayName: 'EntryTitle';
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
    ingestTimestamp: {
      displayName: 'IngestTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isAdmissible: {
      displayName: 'IsAdmissible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pinnedCommit: {
      displayName: 'PinnedCommit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
   * Ingest a new sourced encyclopedia entry into the corpus, pinning it to a specific commit and recording the ingest timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTitle: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isAdmissible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pinnedCommit: ActionParam.PrimitiveType<'string'>;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new sourced encyclopedia entry into the corpus, pinning it to a specific commit and recording the ingest timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestWorkspaceEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestWorkspaceEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new sourced encyclopedia entry into the corpus, pinning it to a specific commit and recording the ingest timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryTitle
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdmissible]
 * @param {ActionParam.PrimitiveType<"string">} pinnedCommit
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestWorkspaceEntry extends ActionDefinition<ingestWorkspaceEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestWorkspaceEntry';
    description: 'Ingest a new sourced encyclopedia entry into the corpus, pinning it to a specific commit and recording the ingest timestamp.';
    displayName: 'Ingest Workspace Entry';
    modifiedEntities: {
      WorkspaceEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestWorkspaceEntry.ParamsDefinition;
    rid: 'ri.action.ingest-workspace-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-workspace-entry';

    signatures: ingestWorkspaceEntry.Signatures;
  };
  apiName: 'ingestWorkspaceEntry';
  type: 'action';
  unsanitizedApiName: 'ingest-workspace-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestWorkspaceEntry: ingestWorkspaceEntry = {
  apiName: 'ingestWorkspaceEntry',
  type: 'action',
  unsanitizedApiName: 'ingest-workspace-entry',
  osdkMetadata: $osdkMetadata,
};
