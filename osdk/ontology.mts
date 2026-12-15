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
  description: "Common governed interface for cloud-itonami/app-itonami-kazaori under ADR-2608130100 and ADR-0093.",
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

export const objEmergencyDeclaration = defineObject({
  apiName: "EmergencyDeclaration",
  displayName: "Emergency Declaration",
  pluralDisplayName: "Emergency Declarations",
  description: "A formal declaration of a disaster emergency event (earthquake, typhoon, flood, wildfire, pandemic, power outage, water/food shortage, building damage, or mass evacuation) that gat",
  primaryKeyPropertyApiName: "declarationId",
  titlePropertyApiName: "declarationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    declarationId: str(),
    hazardType: str(),
    severityLevel: int(),
    declaredAt: ts(),
    attestationRequired: bool(),
    affectedRegionCode: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDamageAssessmentReport = defineObject({
  apiName: "DamageAssessmentReport",
  displayName: "Damage Assessment Report",
  pluralDisplayName: "Damage Assessment Reports",
  description: "A structured report documenting assessed physical, infrastructural, and human impact following a declared emergency event.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    assessmentDate: ts(),
    structuralDamageCount: int(),
    estimatedCasualties: int(),
    infrastructureLossRatio: dbl(),
    assessmentNotes: str(),
    declarationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmergencySupplyDispatch = defineObject({
  apiName: "EmergencySupplyDispatch",
  displayName: "Emergency Supply Dispatch",
  pluralDisplayName: "Emergency Supply Dispatchs",
  description: "A record of emergency supply shipments (food, water, medical, shelter) dispatched in response to a declared emergency.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    supplyCategory: str(),
    quantity: int(),
    dispatchedAt: ts(),
    carveOutApproved: bool(),
    destinationRegion: str(),
    declarationId: str(),
    carveOutId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvacuationCheckIn = defineObject({
  apiName: "EvacuationCheckIn",
  displayName: "Evacuation Check-In",
  pluralDisplayName: "Evacuation Check-Ins",
  description: "A record of an individual or household checking in during a mass evacuation event, tracking shelter status and well-being.",
  primaryKeyPropertyApiName: "checkInId",
  titlePropertyApiName: "checkInId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkInId: str(),
    householdSize: int(),
    shelterStatus: str(),
    checkInTime: ts(),
    medicalNeedsFlag: bool(),
    relocationTarget: str(),
    declarationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilentKazaoriReview = defineObject({
  apiName: "SilentKazaoriReview",
  displayName: "Silent Kazaori Review",
  pluralDisplayName: "Silent Kazaori Reviews",
  description: "An internal governance review record that audits emergency actions for compliance with declaration gates, consent requirements, and Sphere/ICRC/IFRC standards.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewDate: ts(),
    complianceScore: dbl(),
    gatesPassed: bool(),
    reviewerRole: str(),
    findingsSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmergencyCarveOutLog = defineObject({
  apiName: "EmergencyCarveOutLog",
  displayName: "Emergency Carve-Out Log",
  pluralDisplayName: "Emergency Carve-Out Logs",
  description: "An audit log recording emergency carve-out authorizations that bypass standard gates under declared emergency conditions.",
  primaryKeyPropertyApiName: "carveOutId",
  titlePropertyApiName: "carveOutId",
  implementsInterfaces: interfaceMapping,
  properties: {
    carveOutId: str(),
    authorizedBy: str(),
    authorizedAt: ts(),
    scopeDescription: str(),
    isActive: bool(),
    expiryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclarationTriggersAssessment = defineLink({
  apiName: "declarationTriggersAssessment",
  one: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "assessmentReports",
      displayName: "assessmentReports",
      pluralDisplayName: "assessmentReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDamageAssessmentReport,
    metadata: {
      apiName: "triggeringDeclaration",
      displayName: "triggeringDeclaration",
      pluralDisplayName: "triggeringDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "declarationId",
});

export const linkDeclarationAuthorizesDispatch = defineLink({
  apiName: "declarationAuthorizesDispatch",
  one: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "supplyDispatches",
      displayName: "supplyDispatches",
      pluralDisplayName: "supplyDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencySupplyDispatch,
    metadata: {
      apiName: "authorizingDeclaration",
      displayName: "authorizingDeclaration",
      pluralDisplayName: "authorizingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "declarationId",
});

export const linkDeclarationDrivesEvacuation = defineLink({
  apiName: "declarationDrivesEvacuation",
  one: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "evacuationCheckIns",
      displayName: "evacuationCheckIns",
      pluralDisplayName: "evacuationCheckIns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvacuationCheckIn,
    metadata: {
      apiName: "drivingDeclaration",
      displayName: "drivingDeclaration",
      pluralDisplayName: "drivingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "declarationId",
});

export const linkDispatchRequiresCarveOut = defineLink({
  apiName: "dispatchRequiresCarveOut",
  one: {
    object: objEmergencyCarveOutLog,
    metadata: {
      apiName: "carveOutLogs",
      displayName: "carveOutLogs",
      pluralDisplayName: "carveOutLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencySupplyDispatch,
    metadata: {
      apiName: "requiringCarveOut",
      displayName: "requiringCarveOut",
      pluralDisplayName: "requiringCarveOut",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "carveOutId",
});

export const linkReviewAuditsDeclaration = defineLink({
  apiName: "reviewAuditsDeclaration",
  one: {
    object: objSilentKazaoriReview,
    metadata: {
      apiName: "reviewRecords",
      displayName: "reviewRecords",
      pluralDisplayName: "reviewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "auditedDeclaration",
      displayName: "auditedDeclaration",
      pluralDisplayName: "auditedDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const actionIssueEmergencyDeclaration = defineCreateObjectAction({
  objectType: objEmergencyDeclaration,
  apiName: "issue-emergency-declaration",
  displayName: "Issue Emergency Declaration",
  description: "Formally declares a disaster emergency, establishing the governance gate for all downstream emergency effects.",
  status: "active",
  parameterConfiguration: {
    declarationId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    declaredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDamageAssessment = defineCreateObjectAction({
  objectType: objDamageAssessmentReport,
  apiName: "file-damage-assessment",
  displayName: "File Damage Assessment",
  description: "Submits a structured damage assessment report linked to a triggering emergency declaration.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    assessmentDate: reqTs(),
    structuralDamageCount: reqInt(),
    estimatedCasualties: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchEmergencySupplies = defineCreateObjectAction({
  objectType: objEmergencySupplyDispatch,
  apiName: "dispatch-emergency-supplies",
  displayName: "Dispatch Emergency Supplies",
  description: "Initiates an emergency supply dispatch, requiring carve-out approval when bypassing standard gates.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    supplyCategory: reqStr(),
    quantity: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEvacuationCheckIn = defineCreateObjectAction({
  objectType: objEvacuationCheckIn,
  apiName: "record-evacuation-check-in",
  displayName: "Record Evacuation Check-In",
  description: "Logs a household or individual check-in during an active evacuation event.",
  status: "active",
  parameterConfiguration: {
    checkInId: reqStr(),
    householdSize: reqInt(),
    shelterStatus: reqStr(),
    checkInTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeCarveOut = defineCreateObjectAction({
  objectType: objEmergencyCarveOutLog,
  apiName: "authorize-carve-out",
  displayName: "Authorize Emergency Carve-Out",
  description: "Creates an emergency carve-out authorization that permits gated actions under declared emergency conditions.",
  status: "active",
  parameterConfiguration: {
    carveOutId: reqStr(),
    authorizedBy: reqStr(),
    authorizedAt: reqTs(),
    scopeDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilentReview = defineCreateObjectAction({
  objectType: objSilentKazaoriReview,
  apiName: "conduct-silent-review",
  displayName: "Conduct Silent Kazaori Review",
  description: "Initiates a governance review auditing emergency actions against declaration, consent, and standards compliance gates.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewDate: reqTs(),
    complianceScore: reqDbl(),
    gatesPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
