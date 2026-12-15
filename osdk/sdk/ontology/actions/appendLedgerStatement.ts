import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendLedgerStatement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedFrom: {
      displayName: 'DerivedFrom';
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
    hasRedLink: {
      displayName: 'HasRedLink';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isDocumented: {
      displayName: 'IsDocumented';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retrievalDate: {
      displayName: 'RetrievalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    statementText: {
      displayName: 'StatementText';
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
   * Append a new mechanically derived evidence statement to the append-only ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedFrom: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasRedLink?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isDocumented?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly statementText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new mechanically derived evidence statement to the append-only ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendLedgerStatement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendLedgerStatement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new mechanically derived evidence statement to the append-only ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} derivedFrom
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasRedLink]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDocumented]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalDate
 * @param {ActionParam.PrimitiveType<"string">} statementText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendLedgerStatement extends ActionDefinition<appendLedgerStatement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendLedgerStatement';
    description: 'Append a new mechanically derived evidence statement to the append-only ledger.';
    displayName: 'Append Ledger Statement';
    modifiedEntities: {
      LedgerStatement: {
        created: true;
        modified: false;
      };
    };
    parameters: appendLedgerStatement.ParamsDefinition;
    rid: 'ri.action.append-ledger-statement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-ledger-statement';

    signatures: appendLedgerStatement.Signatures;
  };
  apiName: 'appendLedgerStatement';
  type: 'action';
  unsanitizedApiName: 'append-ledger-statement';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendLedgerStatement: appendLedgerStatement = {
  apiName: 'appendLedgerStatement',
  type: 'action',
  unsanitizedApiName: 'append-ledger-statement',
  osdkMetadata: $osdkMetadata,
};
