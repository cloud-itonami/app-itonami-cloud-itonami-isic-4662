export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4662" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-466-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metalwholesaleisic4662" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4662" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Wholesale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4662 metal-ore wholesale operations covering order intake, counterparty diligence, conflict-minerals provenance, dispatch, and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metal-wholesale-isic-4662-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MetalOrder": "entityId",
  "CounterpartyDiligence": "entityId",
  "ConflictMineralsProvenance": "entityId",
  "BulkDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "TradingGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-metal-order": {
    "objectType": "MetalOrder",
    "primaryKey": "entityId"
  },
  "screen-counterparty-sanctions": {
    "objectType": "CounterpartyDiligence",
    "primaryKey": "entityId"
  },
  "verify-conflict-minerals-provenance": {
    "objectType": "ConflictMineralsProvenance",
    "primaryKey": "entityId"
  },
  "dispatch-bulk-shipment": {
    "objectType": "BulkDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice-payment": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "TradingGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
