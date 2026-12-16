import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceRepository = defineObject({
  apiName: "SourceRepository",
  displayName: "Source Repository",
  pluralDisplayName: "Source Repositorys",
  description: "A remote repository or manifest entry ingested into the workspace as a sourced encyclopedia record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositoryPath: str(),
    pinnedCommit: str(),
    isPublic: bool(),
    ingestedAt: ts(),
    sourceLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspaceEntry = defineObject({
  apiName: "WorkspaceEntry",
  displayName: "Workspace Entry",
  pluralDisplayName: "Workspace Entrys",
  description: "A single encyclopedia entry within the workspace corpus, derived from one or more source repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTitle: str(),
    statementCount: int(),
    isDocumented: bool(),
    redLinkCount: int(),
    warningCount: int(),
    lastCycleAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCycleRecord = defineObject({
  apiName: "CycleRecord",
  displayName: "Cycle Record",
  pluralDisplayName: "Cycle Records",
  description: "A single execution cycle of the orchestrator, tracking what was observed and processed during one run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleSequence: int(),
    startedAt: ts(),
    completedAt: ts(),
    entriesProcessed: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerStatement = defineObject({
  apiName: "LedgerStatement",
  displayName: "Ledger Statement",
  pluralDisplayName: "Ledger Statements",
  description: "An append-only record of what a cycle actually observed, providing evidence of orchestrator activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statementText: str(),
    derivedFromCommit: str(),
    recordedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedSite = defineObject({
  apiName: "RenderedSite",
  displayName: "Rendered Site",
  pluralDisplayName: "Rendered Sites",
  description: "A derived static site artifact generated from the workspace corpus by the render pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    outputDirectory: str(),
    renderedAt: ts(),
    pageCount: int(),
    compatibilityDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrchestrationCycle = defineObject({
  apiName: "OrchestrationCycle",
  displayName: "Orchestration Cycle",
  pluralDisplayName: "Orchestration Cycles",
  description: "The top-level orchestration run that coordinates ingestion, workspace processing, and site rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleLabel: str(),
    triggeredBy: str(),
    startedAt: ts(),
    finishedAt: ts(),
    isSuccessful: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceRepositoryContainsEntry = defineLink({
  apiName: "sourceRepositoryContainsEntry",
  one: {
    object: objSourceRepository,
    metadata: {
      apiName: "containedEntries",
      displayName: "containedEntries",
      pluralDisplayName: "containedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspaceEntry,
    metadata: {
      apiName: "sourceRepository",
      displayName: "sourceRepository",
      pluralDisplayName: "sourceRepository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleRecordProcessedEntry = defineLink({
  apiName: "cycleRecordProcessedEntry",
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
      apiName: "cycleRecord",
      displayName: "cycleRecord",
      pluralDisplayName: "cycleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCycleRecordProducedStatement = defineLink({
  apiName: "cycleRecordProducedStatement",
  one: {
    object: objCycleRecord,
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
      apiName: "cycleRecord",
      displayName: "cycleRecord",
      pluralDisplayName: "cycleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrchestrationCycleDroveCycleRecord = defineLink({
  apiName: "orchestrationCycleDroveCycleRecord",
  one: {
    object: objOrchestrationCycle,
    metadata: {
      apiName: "droveCycleRecords",
      displayName: "droveCycleRecords",
      pluralDisplayName: "droveCycleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCycleRecord,
    metadata: {
      apiName: "orchestrationCycle",
      displayName: "orchestrationCycle",
      pluralDisplayName: "orchestrationCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrchestrationCycleRenderedSite = defineLink({
  apiName: "orchestrationCycleRenderedSite",
  one: {
    object: objOrchestrationCycle,
    metadata: {
      apiName: "renderedSites",
      displayName: "renderedSites",
      pluralDisplayName: "renderedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedSite,
    metadata: {
      apiName: "orchestrationCycle",
      displayName: "orchestrationCycle",
      pluralDisplayName: "orchestrationCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "loopJitenOrchestratorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "loopJitenOrchestratorGovernedRecords",
      displayName: "loopJitenOrchestratorGovernedRecords",
      pluralDisplayName: "loopJitenOrchestratorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRepository,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "loopJitenOrchestratorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "loopJitenOrchestratorDomainItems",
      displayName: "loopJitenOrchestratorDomainItems",
      pluralDisplayName: "loopJitenOrchestratorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRepository,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestWorkspaceEntry = defineCreateObjectAction({
  objectType: objWorkspaceEntry,
  apiName: "ingest-workspace-entry",
  displayName: "Ingest Workspace Entry",
  description: "Creates a new workspace entry from a source repository, deriving all statements mechanically from the record read at ingest time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTitle: reqStr(),
    statementCount: reqInt(),
    isDocumented: reqBool(),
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
  description: "Appends a new evidence statement to the append-only ledger, recording what a cycle actually observed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statementText: reqStr(),
    derivedFromCommit: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunOrchestrationCycle = defineCreateObjectAction({
  objectType: objOrchestrationCycle,
  apiName: "run-orchestration-cycle",
  displayName: "Run Orchestration Cycle",
  description: "Initiates a new orchestration cycle that coordinates ingestion, workspace processing, and optional site rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleLabel: reqStr(),
    triggeredBy: reqStr(),
    startedAt: reqTs(),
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
  description: "Generates a static site artifact from the current workspace corpus, producing pages derived from live query results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    outputDirectory: reqStr(),
    renderedAt: reqTs(),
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
  description: "Re-reads the source repository at its pinned commit and updates metadata fields to reflect current state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositoryPath: reqStr(),
    pinnedCommit: reqStr(),
    isPublic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
