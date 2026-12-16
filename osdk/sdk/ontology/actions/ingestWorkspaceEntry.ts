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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isDocumented: {
      displayName: 'IsDocumented';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCycleAt: {
      displayName: 'LastCycleAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    redLinkCount: {
      displayName: 'RedLinkCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statementCount: {
      displayName: 'StatementCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    warningCount: {
      displayName: 'WarningCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Creates a new workspace entry from a source repository, deriving all statements mechanically from the record read at ingest time.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTitle: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDocumented: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCycleAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly redLinkCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statementCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warningCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new workspace entry from a source repository, deriving all statements mechanically from the record read at ingest time.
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
 * Creates a new workspace entry from a source repository, deriving all statements mechanically from the record read at ingest time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryTitle
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDocumented
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCycleAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [redLinkCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} statementCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [warningCount]
 */
export interface ingestWorkspaceEntry extends ActionDefinition<ingestWorkspaceEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestWorkspaceEntry';
    description: 'Creates a new workspace entry from a source repository, deriving all statements mechanically from the record read at ingest time.';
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
