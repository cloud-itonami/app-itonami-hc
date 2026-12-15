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
  description: "Common governed interface for cloud-itonami/app-itonami-hc under ADR-2608130100 and ADR-0093.",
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

export const objShiftBooking = defineObject({
  apiName: "ShiftBooking",
  displayName: "Shift Booking",
  pluralDisplayName: "Shift Bookings",
  description: "A booked gig shift linking a service provider to a demand-side posting, Timee-style.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    hourlyRateYen: dbl(),
    status: str(),
    isLabourLawChecked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMicroTaskHit = defineObject({
  apiName: "MicroTaskHit",
  displayName: "Micro-Task HIT",
  pluralDisplayName: "Micro-Task HITs",
  description: "A single micro-task HIT (Human Intelligence Task) in the MTurk-style marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    rewardYen: dbl(),
    deadline: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceProvider = defineObject({
  apiName: "ServiceProvider",
  displayName: "Service Provider",
  pluralDisplayName: "Service Providers",
  description: "An individual or entity offering labour services on the marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    kycStatus: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKycApplication = defineObject({
  apiName: "KycApplication",
  displayName: "KYC Application",
  pluralDisplayName: "KYC Applications",
  description: "An E2E-encrypted know-your-customer application submitted by a service provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submittedAt: ts(),
    documentType: str(),
    isEncrypted: bool(),
    reviewOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabourLawCheck = defineObject({
  apiName: "LabourLawCheck",
  displayName: "Labour Law Check",
  pluralDisplayName: "Labour Law Checks",
  description: "A compliance check record verifying Japanese labour-law requirements for a shift or task.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkTimestamp: ts(),
    violationsCount: int(),
    isCompliant: bool(),
    regulationCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatrixNotification = defineObject({
  apiName: "MatrixNotification",
  displayName: "Matrix Notification",
  pluralDisplayName: "Matrix Notifications",
  description: "A notification event delivered via Matrix protocol to participants of a shift or task.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sentAt: ts(),
    channelId: str(),
    messageType: str(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProviderShiftBookings = defineLink({
  apiName: "providerShiftBookings",
  one: {
    object: objServiceProvider,
    metadata: {
      apiName: "shiftBookings",
      displayName: "shiftBookings",
      pluralDisplayName: "shiftBookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiftBooking,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderKycApplications = defineLink({
  apiName: "providerKycApplications",
  one: {
    object: objServiceProvider,
    metadata: {
      apiName: "kycApplications",
      displayName: "kycApplications",
      pluralDisplayName: "kycApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKycApplication,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftLabourLawChecks = defineLink({
  apiName: "shiftLabourLawChecks",
  one: {
    object: objShiftBooking,
    metadata: {
      apiName: "labourLawChecks",
      displayName: "labourLawChecks",
      pluralDisplayName: "labourLawChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabourLawCheck,
    metadata: {
      apiName: "shiftBooking",
      displayName: "shiftBooking",
      pluralDisplayName: "shiftBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftMatrixNotifications = defineLink({
  apiName: "shiftMatrixNotifications",
  one: {
    object: objShiftBooking,
    metadata: {
      apiName: "matrixNotifications",
      displayName: "matrixNotifications",
      pluralDisplayName: "matrixNotifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatrixNotification,
    metadata: {
      apiName: "shiftBooking",
      displayName: "shiftBooking",
      pluralDisplayName: "shiftBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMicroTaskMatrixNotifications = defineLink({
  apiName: "microTaskMatrixNotifications",
  one: {
    object: objMicroTaskHit,
    metadata: {
      apiName: "matrixNotifications",
      displayName: "matrixNotifications",
      pluralDisplayName: "matrixNotifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatrixNotification,
    metadata: {
      apiName: "microTaskHit",
      displayName: "microTaskHit",
      pluralDisplayName: "microTaskHit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionConfirmShiftBooking = defineCreateObjectAction({
  objectType: objShiftBooking,
  apiName: "confirm-shift-booking",
  displayName: "Confirm Shift Booking",
  description: "Confirms a pending shift booking and triggers labour-law compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    hourlyRateYen: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMicroTaskHit = defineCreateObjectAction({
  objectType: objMicroTaskHit,
  apiName: "approve-micro-task-hit",
  displayName: "Approve Micro-Task HIT",
  description: "Approves a submitted micro-task HIT and releases compensation to the provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    rewardYen: reqDbl(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitKycApplication = defineCreateObjectAction({
  objectType: objKycApplication,
  apiName: "submit-kyc-application",
  displayName: "Submit KYC Application",
  description: "Submits an E2E-encrypted KYC application for a service provider's identity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedAt: reqTs(),
    documentType: reqStr(),
    isEncrypted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunLabourLawCheck = defineCreateObjectAction({
  objectType: objLabourLawCheck,
  apiName: "run-labour-law-check",
  displayName: "Run Labour Law Check",
  description: "Executes a Japanese labour-law compliance check against a shift booking or micro-task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkTimestamp: reqTs(),
    violationsCount: reqInt(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendMatrixNotification = defineCreateObjectAction({
  objectType: objMatrixNotification,
  apiName: "send-matrix-notification",
  displayName: "Send Matrix Notification",
  description: "Dispatches a notification event to the relevant Matrix channel for a shift or task.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sentAt: reqTs(),
    channelId: reqStr(),
    messageType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
