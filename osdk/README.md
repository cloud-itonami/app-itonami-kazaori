<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kazaori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kazaori-v1`
- **Display Name**: Kazaori Disaster Response Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kazaoriCivilianDisasterResponseToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kazaoriCivilianDisasterResponseToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EmergencyDeclaration` (PK: `entityId`) — Formal declaration of a disaster emergency event that gates all downstream response actions.
- `DamageAssessmentReport` (PK: `entityId`) — Structured assessment of physical and infrastructural damage following an emergency declaration.
- `EmergencySupplyDispatch` (PK: `entityId`) — Record of emergency supply shipments dispatched in response to a declared emergency.
- `EvacuationCheckIn` (PK: `entityId`) — Record of an individual or group checking in at an evacuation shelter or safe zone.
- `SilentKazaoriReview` (PK: `entityId`) — Governed silent review record for auditing emergency response actions without public disclosure.
- `EmergencyCarveOutLog` (PK: `entityId`) — Audit log recording authorized carve-outs from standard emergency response protocols.
