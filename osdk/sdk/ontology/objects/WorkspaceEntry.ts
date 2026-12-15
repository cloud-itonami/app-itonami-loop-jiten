import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CycleRecord } from './CycleRecord.js';
import type { LedgerStatement } from './LedgerStatement.js';
import type { SourceRepository } from './SourceRepository.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkspaceEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'entryTitle'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestTimestamp'
    | 'isAdmissible'
    | 'pinnedCommit'
    | 'sourcePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingRepository: $SingleLinkAccessor<SourceRepository>;
    readonly processingCycles: $SingleLinkAccessor<CycleRecord>;
    readonly producedStatements: LedgerStatement.ObjectSet;
    readonly sourceRepositories: SourceRepository.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntryTitle'
     */
    readonly entryTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestTimestamp'
     */
    readonly ingestTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAdmissible'
     */
    readonly isAdmissible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinnedCommit'
     */
    readonly pinnedCommit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePath'
     */
    readonly sourcePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkspaceEntry, WorkspaceEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkspaceEntry.Props = keyof WorkspaceEntry.Props,
  > = $Osdk.Instance<WorkspaceEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkspaceEntry.Props = keyof WorkspaceEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkspaceEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkspaceEntry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkspaceEntry.ObjectSet;
    props: WorkspaceEntry.Props;
    linksType: WorkspaceEntry.Links;
    strictProps: WorkspaceEntry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WorkspaceEntry';
    description: 'A sourced encyclopedia entry ingested into the loop-jiten corpus, pinned to a specific commit and path.';
    displayName: 'Workspace Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hostingRepository: $ObjectMetadata.Link<SourceRepository, false>;
      processingCycles: $ObjectMetadata.Link<CycleRecord, false>;
      producedStatements: $ObjectMetadata.Link<LedgerStatement, true>;
      sourceRepositories: $ObjectMetadata.Link<SourceRepository, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryTitle'
       */
      entryTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestTimestamp'
       */
      ingestTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAdmissible'
       */
      isAdmissible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinnedCommit'
       */
      pinnedCommit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePath'
       */
      sourcePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkspaceEntry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkspaceEntry = {
  type: 'object',
  apiName: 'WorkspaceEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkspaceEntry',
  },
} satisfies WorkspaceEntry & { internalDoNotUseMetadata: { rid: string } } as WorkspaceEntry;
