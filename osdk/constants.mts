export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-jiten" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-jiten-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopjitenorchestrator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopJiten" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loop-Jiten Continuous Orchestrator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the append-only cycle orchestrator that ingests sourced encyclopedia entries, runs ordered cycles, and maintains an evidence ledger without recomputing scoring truth." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-jiten-orchestrator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkspaceEntry": "entityId",
  "CycleRecord": "entityId",
  "LedgerStatement": "entityId",
  "SourceRepository": "entityId",
  "RenderedSite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-workspace-entry": {
    "objectType": "WorkspaceEntry",
    "primaryKey": "entityId"
  },
  "run-orchestration-cycle": {
    "objectType": "CycleRecord",
    "primaryKey": "entityId"
  },
  "append-ledger-statement": {
    "objectType": "LedgerStatement",
    "primaryKey": "entityId"
  },
  "refresh-source-metadata": {
    "objectType": "SourceRepository",
    "primaryKey": "entityId"
  },
  "render-site-artifact": {
    "objectType": "RenderedSite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
