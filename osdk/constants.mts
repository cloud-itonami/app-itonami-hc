export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hcgigmarketplace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Human Computing Gig & Micro-Task Marketplace" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a Timee-style shift-booking and MTurk-style micro-task HIT marketplace with Japanese labour-law compliance checks, Matrix notifications, and E2E-encrypted service-provider KYC." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hcGigMarketplaceToRepositoryAnchor",
    "fromObject": "KycApplication",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hcGigMarketplaceToCanonicalParent",
    "fromObject": "KycApplication",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hc-gig-marketplace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KycApplication": "entityId",
  "ServiceProvider": "entityId",
  "ShiftBooking": "entityId",
  "MicroTaskHit": "entityId",
  "LabourLawCheck": "entityId",
  "MatrixNotification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-kyc-application": {
    "objectType": "KycApplication",
    "primaryKey": "entityId"
  },
  "confirm-shift-booking": {
    "objectType": "ShiftBooking",
    "primaryKey": "entityId"
  },
  "run-labour-law-check": {
    "objectType": "LabourLawCheck",
    "primaryKey": "entityId"
  },
  "send-matrix-notification": {
    "objectType": "MatrixNotification",
    "primaryKey": "entityId"
  },
  "approve-micro-task-hit": {
    "objectType": "MicroTaskHit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
