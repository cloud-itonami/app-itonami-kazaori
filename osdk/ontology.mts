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

export const objEmergencyDeclaration = defineObject({
  apiName: "EmergencyDeclaration",
  displayName: "Emergency Declaration",
  pluralDisplayName: "Emergency Declarations",
  description: "Formal declaration of a disaster emergency event that gates all downstream response actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationType: str(),
    severityLevel: int(),
    declaredAt: ts(),
    issuingAuthority: str(),
    attestationDigest: str(),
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

export const objDamageAssessmentReport = defineObject({
  apiName: "DamageAssessmentReport",
  displayName: "Damage Assessment Report",
  pluralDisplayName: "Damage Assessment Reports",
  description: "Structured assessment of physical and infrastructural damage following an emergency declaration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentScope: str(),
    structuralDamageRatio: dbl(),
    casualtyEstimate: int(),
    infrastructureLossSummary: str(),
    filedAt: ts(),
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

export const objEmergencySupplyDispatch = defineObject({
  apiName: "EmergencySupplyDispatch",
  displayName: "Emergency Supply Dispatch",
  pluralDisplayName: "Emergency Supply Dispatchs",
  description: "Record of emergency supply shipments dispatched in response to a declared emergency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    quantity: int(),
    destinationZone: str(),
    dispatchedAt: ts(),
    carveOutLinked: bool(),
    dispatchDigest: str(),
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

export const objEvacuationCheckIn = defineObject({
  apiName: "EvacuationCheckIn",
  displayName: "Evacuation Check-In",
  pluralDisplayName: "Evacuation Check-Ins",
  description: "Record of an individual or group checking in at an evacuation shelter or safe zone.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shelterId: str(),
    partySize: int(),
    checkedInAt: ts(),
    medicalNeedsFlag: bool(),
    checkInDigest: str(),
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

export const objSilentKazaoriReview = defineObject({
  apiName: "SilentKazaoriReview",
  displayName: "Silent Kazaori Review",
  pluralDisplayName: "Silent Kazaori Reviews",
  description: "Governed silent review record for auditing emergency response actions without public disclosure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScope: str(),
    reviewerIdentity: str(),
    reviewCompletedAt: ts(),
    findingsDigest: str(),
    reviewPassed: bool(),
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

export const objEmergencyCarveOutLog = defineObject({
  apiName: "EmergencyCarveOutLog",
  displayName: "Emergency Carve-Out Log",
  pluralDisplayName: "Emergency Carve-Out Logs",
  description: "Audit log recording authorized carve-outs from standard emergency response protocols.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carveOutReason: str(),
    authorizedBy: str(),
    authorizedAt: ts(),
    expiryTimestamp: ts(),
    carveOutDigest: str(),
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

export const linkDeclarationAssessments = defineLink({
  apiName: "declarationAssessments",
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
      apiName: "parentDeclaration",
      displayName: "parentDeclaration",
      pluralDisplayName: "parentDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationDispatches = defineLink({
  apiName: "declarationDispatches",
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
      apiName: "parentDeclaration",
      displayName: "parentDeclaration",
      pluralDisplayName: "parentDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationEvacuations = defineLink({
  apiName: "declarationEvacuations",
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
      apiName: "parentDeclaration",
      displayName: "parentDeclaration",
      pluralDisplayName: "parentDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchCarveOuts = defineLink({
  apiName: "dispatchCarveOuts",
  one: {
    object: objEmergencySupplyDispatch,
    metadata: {
      apiName: "carveOutLogs",
      displayName: "carveOutLogs",
      pluralDisplayName: "carveOutLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyCarveOutLog,
    metadata: {
      apiName: "parentDispatch",
      displayName: "parentDispatch",
      pluralDisplayName: "parentDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationReviews = defineLink({
  apiName: "declarationReviews",
  one: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "silentReviews",
      displayName: "silentReviews",
      pluralDisplayName: "silentReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilentKazaoriReview,
    metadata: {
      apiName: "parentDeclaration",
      displayName: "parentDeclaration",
      pluralDisplayName: "parentDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kazaoriCivilianDisasterResponseToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kazaoriCivilianDisasterResponseGovernedRecords",
      displayName: "kazaoriCivilianDisasterResponseGovernedRecords",
      pluralDisplayName: "kazaoriCivilianDisasterResponseGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyDeclaration,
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
  apiName: "kazaoriCivilianDisasterResponseToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kazaoriCivilianDisasterResponseDomainItems",
      displayName: "kazaoriCivilianDisasterResponseDomainItems",
      pluralDisplayName: "kazaoriCivilianDisasterResponseDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyDeclaration,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIssueEmergencyDeclaration = defineCreateObjectAction({
  objectType: objEmergencyDeclaration,
  apiName: "issue-emergency-declaration",
  displayName: "Issue Emergency Declaration",
  description: "Creates a new emergency declaration record gated by attestation digest and egress posture checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationType: reqStr(),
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
  description: "Files a damage assessment report linked to an active emergency declaration, computing structural damage ratio and casualty estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentScope: reqStr(),
    structuralDamageRatio: reqDbl(),
    casualtyEstimate: reqInt(),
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
  description: "Dispatches emergency supplies to a destination zone, requiring an active declaration and optional carve-out linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    quantity: reqInt(),
    destinationZone: reqStr(),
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
  description: "Records an individual or group check-in at an evacuation shelter, flagging medical needs when present.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shelterId: reqStr(),
    partySize: reqInt(),
    checkedInAt: reqTs(),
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
  displayName: "Conduct Silent Review",
  description: "Initiates and completes a governed silent review of emergency response artifacts without public disclosure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScope: reqStr(),
    reviewerIdentity: reqStr(),
    reviewCompletedAt: reqTs(),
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
  displayName: "Authorize Carve-Out",
  description: "Authorizes a carve-out from standard emergency response protocols with justification, expiry, and digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carveOutReason: reqStr(),
    authorizedBy: reqStr(),
    authorizedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
