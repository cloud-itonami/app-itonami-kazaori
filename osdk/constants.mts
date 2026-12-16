export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kazaori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kazaori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kazaoriciviliandisasterresponse" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKazaori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kazaori Disaster Response Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed civilian disaster-response ontology covering emergency declarations, damage assessments, supply dispatches, evacuation check-ins, silent reviews, and carve-out logs for the Kazaori religious-" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kazaoriCivilianDisasterResponseToRepositoryAnchor",
    "fromObject": "EmergencyDeclaration",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kazaoriCivilianDisasterResponseToCanonicalParent",
    "fromObject": "EmergencyDeclaration",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kazaori-civilian-disaster-response-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmergencyDeclaration": "entityId",
  "DamageAssessmentReport": "entityId",
  "EmergencySupplyDispatch": "entityId",
  "EvacuationCheckIn": "entityId",
  "SilentKazaoriReview": "entityId",
  "EmergencyCarveOutLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-emergency-declaration": {
    "objectType": "EmergencyDeclaration",
    "primaryKey": "entityId"
  },
  "file-damage-assessment": {
    "objectType": "DamageAssessmentReport",
    "primaryKey": "entityId"
  },
  "dispatch-emergency-supplies": {
    "objectType": "EmergencySupplyDispatch",
    "primaryKey": "entityId"
  },
  "record-evacuation-check-in": {
    "objectType": "EvacuationCheckIn",
    "primaryKey": "entityId"
  },
  "conduct-silent-review": {
    "objectType": "SilentKazaoriReview",
    "primaryKey": "entityId"
  },
  "authorize-carve-out": {
    "objectType": "EmergencyCarveOutLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
