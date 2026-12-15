import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshSourceMetadata {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defaultBranch: {
      displayName: 'DefaultBranch';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRetrieved: {
      displayName: 'LastRetrieved';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repoSlug: {
      displayName: 'RepoSlug';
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
   * Retrieve updated metadata for a source repository from the GitHub API, updating public/private status and default branch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defaultBranch: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRetrieved?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Retrieve updated metadata for a source repository from the GitHub API, updating public/private status and default branch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshSourceMetadata.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshSourceMetadata.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Retrieve updated metadata for a source repository from the GitHub API, updating public/private status and default branch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defaultBranch
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublic
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRetrieved]
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshSourceMetadata extends ActionDefinition<refreshSourceMetadata.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshSourceMetadata';
    description: 'Retrieve updated metadata for a source repository from the GitHub API, updating public/private status and default branch.';
    displayName: 'Refresh Source Metadata';
    modifiedEntities: {
      SourceRepository: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshSourceMetadata.ParamsDefinition;
    rid: 'ri.action.refresh-source-metadata';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-source-metadata';

    signatures: refreshSourceMetadata.Signatures;
  };
  apiName: 'refreshSourceMetadata';
  type: 'action';
  unsanitizedApiName: 'refresh-source-metadata';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshSourceMetadata: refreshSourceMetadata = {
  apiName: 'refreshSourceMetadata',
  type: 'action',
  unsanitizedApiName: 'refresh-source-metadata',
  osdkMetadata: $osdkMetadata,
};
