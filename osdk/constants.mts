export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kazaori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kazaori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kazaoriciviliandisasterresponse" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKazaori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kazaori Civilian Disaster Response Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a religious-corp civilian disaster response substrate covering emergency declarations, damage assessments, supply dispatch, evacuation check-ins, and silencing reviews across the" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kazaori-civilian-disaster-response-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmergencyDeclaration": "declarationId",
  "DamageAssessmentReport": "reportId",
  "EmergencySupplyDispatch": "dispatchId",
  "EvacuationCheckIn": "checkInId",
  "SilentKazaoriReview": "reviewId",
  "EmergencyCarveOutLog": "carveOutId"
} as const;
export const ACTION_BINDINGS = {
  "issue-emergency-declaration": {
    "objectType": "EmergencyDeclaration",
    "primaryKey": "declarationId"
  },
  "file-damage-assessment": {
    "objectType": "DamageAssessmentReport",
    "primaryKey": "reportId"
  },
  "dispatch-emergency-supplies": {
    "objectType": "EmergencySupplyDispatch",
    "primaryKey": "dispatchId"
  },
  "record-evacuation-check-in": {
    "objectType": "EvacuationCheckIn",
    "primaryKey": "checkInId"
  },
  "authorize-carve-out": {
    "objectType": "EmergencyCarveOutLog",
    "primaryKey": "carveOutId"
  },
  "conduct-silent-review": {
    "objectType": "SilentKazaoriReview",
    "primaryKey": "reviewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
