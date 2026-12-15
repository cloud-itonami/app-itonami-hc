export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hcgigmarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Human Computing Gig Marketplace" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a gig-shift and micro-task marketplace with Japanese labour-law compliance, KYC verification, and Matrix notification channels." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hc-gig-marketplace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiftBooking": "entityId",
  "MicroTaskHit": "entityId",
  "ServiceProvider": "entityId",
  "KycApplication": "entityId",
  "LabourLawCheck": "entityId",
  "MatrixNotification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-shift-booking": {
    "objectType": "ShiftBooking",
    "primaryKey": "entityId"
  },
  "approve-micro-task-hit": {
    "objectType": "MicroTaskHit",
    "primaryKey": "entityId"
  },
  "submit-kyc-application": {
    "objectType": "KycApplication",
    "primaryKey": "entityId"
  },
  "run-labour-law-check": {
    "objectType": "LabourLawCheck",
    "primaryKey": "entityId"
  },
  "send-matrix-notification": {
    "objectType": "MatrixNotification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
