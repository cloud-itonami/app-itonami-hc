<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-v1`
- **Display Name**: Human Computing Gig & Micro-Task Marketplace
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hcGigMarketplaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hcGigMarketplaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KycApplication` (PK: `entityId`) — E2E-encrypted Know-Your-Customer application submitted by a service provider to onboard onto the marketplace.
- `ServiceProvider` (PK: `entityId`) — Registered gig worker or micro-task executor eligible to accept shifts and HITs on the marketplace.
- `ShiftBooking` (PK: `entityId`) — A Timee-style gig shift booking linking a service provider to a specific time-slot and venue.
- `MicroTaskHit` (PK: `entityId`) — An MTurk-style Human Intelligence Task (HIT) posted for completion by service providers.
- `LabourLawCheck` (PK: `entityId`) — A Japanese labour-law compliance evaluation run against a service provider or shift booking.
- `MatrixNotification` (PK: `entityId`) — A Matrix protocol notification dispatched to a service provider or stakeholder upon a marketplace event.
