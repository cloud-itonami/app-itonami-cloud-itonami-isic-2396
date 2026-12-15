export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2396" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-239-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dimensionstoneplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2396" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dimension Stone Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2396 dimension-stone fabrication plant operations covering quarried-block intake, sawing, polishing, edge-profiling, inspection, and shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dimension-stone-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "QuarriedBlock": "blockId",
  "ProductionBatch": "batchId",
  "FabricationEquipment": "equipmentId",
  "ShipmentOrder": "shipmentId",
  "SafetyConcern": "concernId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "FabricationEquipment",
    "primaryKey": "equipmentId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-outbound-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "register-quarried-block": {
    "objectType": "QuarriedBlock",
    "primaryKey": "blockId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
