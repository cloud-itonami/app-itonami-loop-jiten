import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-loop-jiten under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkspaceEntry = defineObject({
  apiName: "WorkspaceEntry",
  displayName: "Workspace Entry",
  pluralDisplayName: "Workspace Entrys",
  description: "A sourced encyclopedia entry ingested into the loop-jiten corpus, pinned to a specific commit and path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTitle: str(),
    sourcePath: str(),
    pinnedCommit: str(),
    ingestTimestamp: ts(),
    isAdmissible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCycleRecord = defineObject({
  apiName: "CycleRecord",
  displayName: "Cycle Record",
  pluralDisplayName: "Cycle Records",
  description: "A single execution of the loop-jiten cycle, capturing what was observed and the ordering of operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleTimestamp: ts(),
    entriesProcessed: int(),
    cycleStatus: str(),
    evidenceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerStatement = defineObject({
  apiName: "LedgerStatement",
  displayName: "Ledger Statement",
  pluralDisplayName: "Ledger Statements",
  description: "An append-only evidence statement in the loop-jiten ledger, mechanically derived from a record read at ingest time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statementText: str(),
    derivedFrom: str(),
    retrievalDate: ts(),
    isDocumented: bool(),
    hasRedLink: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRepository = defineObject({
  apiName: "SourceRepository",
  displayName: "Source Repository",
  pluralDisplayName: "Source Repositorys",
  description: "A GitHub repository tracked as a source for workspace entries, with public/private status and default branch metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoSlug: str(),
    isPublic: bool(),
    defaultBranch: str(),
    lastRetrieved: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedSite = defineObject({
  apiName: "RenderedSite",
  displayName: "Rendered Site",
  pluralDisplayName: "Rendered Sites",
  description: "A derived static site artifact produced by the render_site script, serving the jiten corpus pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildTimestamp: ts(),
    outputDirectory: str(),
    pageCount: int(),
    isDerived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCycleProcessedEntries = defineLink({
  apiName: "cycleProcessedEntries",
  one: {
    object: objCycleRecord,
    metadata: {
      apiName: "processedEntries",
      displayName: "processedEntries",
      pluralDisplayName: "processedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceEntry,
    metadata: {
      apiName: "processingCycles",
      displayName: "processingCycles",
      pluralDisplayName: "processingCycles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntryProducedStatements = defineLink({
  apiName: "entryProducedStatements",
  one: {
    object: objWorkspaceEntry,
    metadata: {
      apiName: "producedStatements",
      displayName: "producedStatements",
      pluralDisplayName: "producedStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerStatement,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntrySourcedFromRepo = defineLink({
  apiName: "entrySourcedFromRepo",
  one: {
    object: objWorkspaceEntry,
    metadata: {
      apiName: "sourceRepositories",
      displayName: "sourceRepositories",
      pluralDisplayName: "sourceRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRepository,
    metadata: {
      apiName: "sourcedEntries",
      displayName: "sourcedEntries",
      pluralDisplayName: "sourcedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleTriggeredRender = defineLink({
  apiName: "cycleTriggeredRender",
  one: {
    object: objCycleRecord,
    metadata: {
      apiName: "triggeredRenders",
      displayName: "triggeredRenders",
      pluralDisplayName: "triggeredRenders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedSite,
    metadata: {
      apiName: "triggeringCycle",
      displayName: "triggeringCycle",
      pluralDisplayName: "triggeringCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepoHostedEntries = defineLink({
  apiName: "repoHostedEntries",
  one: {
    object: objSourceRepository,
    metadata: {
      apiName: "hostedEntries",
      displayName: "hostedEntries",
      pluralDisplayName: "hostedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceEntry,
    metadata: {
      apiName: "hostingRepository",
      displayName: "hostingRepository",
      pluralDisplayName: "hostingRepository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestWorkspaceEntry = defineCreateObjectAction({
  objectType: objWorkspaceEntry,
  apiName: "ingest-workspace-entry",
  displayName: "Ingest Workspace Entry",
  description: "Ingest a new sourced encyclopedia entry into the corpus, pinning it to a specific commit and recording the ingest timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTitle: reqStr(),
    sourcePath: reqStr(),
    pinnedCommit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunOrchestrationCycle = defineCreateObjectAction({
  objectType: objCycleRecord,
  apiName: "run-orchestration-cycle",
  displayName: "Run Orchestration Cycle",
  description: "Initiate a new loop-jiten cycle that processes workspace entries in order and produces evidence statements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleTimestamp: reqTs(),
    entriesProcessed: reqInt(),
    cycleStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerStatement = defineCreateObjectAction({
  objectType: objLedgerStatement,
  apiName: "append-ledger-statement",
  displayName: "Append Ledger Statement",
  description: "Append a new mechanically derived evidence statement to the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statementText: reqStr(),
    derivedFrom: reqStr(),
    retrievalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshSourceMetadata = defineCreateObjectAction({
  objectType: objSourceRepository,
  apiName: "refresh-source-metadata",
  displayName: "Refresh Source Metadata",
  description: "Retrieve updated metadata for a source repository from the GitHub API, updating public/private status and default branch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoSlug: reqStr(),
    isPublic: reqBool(),
    defaultBranch: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderSiteArtifact = defineCreateObjectAction({
  objectType: objRenderedSite,
  apiName: "render-site-artifact",
  displayName: "Render Site Artifact",
  description: "Trigger the render_site script to generate a new static site build from the current corpus state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildTimestamp: reqTs(),
    outputDirectory: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
