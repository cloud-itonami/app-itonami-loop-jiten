<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-jiten — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-jiten-v1`
- **Display Name**: Loop-Jiten Orchestrator Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `loopJitenOrchestratorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `loopJitenOrchestratorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SourceRepository` (PK: `entityId`) — A remote repository or manifest entry ingested into the workspace as a sourced encyclopedia record.
- `WorkspaceEntry` (PK: `entityId`) — A single encyclopedia entry within the workspace corpus, derived from one or more source repositories.
- `CycleRecord` (PK: `entityId`) — A single execution cycle of the orchestrator, tracking what was observed and processed during one run.
- `LedgerStatement` (PK: `entityId`) — An append-only record of what a cycle actually observed, providing evidence of orchestrator activity.
- `RenderedSite` (PK: `entityId`) — A derived static site artifact generated from the workspace corpus by the render pipeline.
- `OrchestrationCycle` (PK: `entityId`) — The top-level orchestration run that coordinates ingestion, workspace processing, and site rendering.
