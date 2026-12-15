export const REPO_FULL_NAME = "cloud-itonami/app-itonami-warehouse" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-warehouse-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiwarehouseedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWarehouse" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Warehouse Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the dormant warehouse-management edge surface that once served four XRPC methods (registerSku, putaway, pick, getInventory) as a thin Cloudflare Worker proxy in front of business logic ho" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-warehouse-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SkuRecord": "entityId",
  "InventoryLot": "entityId",
  "PutawayTask": "entityId",
  "PickOrder": "entityId",
  "EdgeDispatcher": "entityId",
  "XrpcMethod": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-sku": {
    "objectType": "SkuRecord",
    "primaryKey": "entityId"
  },
  "initiate-putaway": {
    "objectType": "PutawayTask",
    "primaryKey": "entityId"
  },
  "complete-putaway": {
    "objectType": "PutawayTask",
    "primaryKey": "entityId"
  },
  "create-pick-order": {
    "objectType": "PickOrder",
    "primaryKey": "entityId"
  },
  "ship-pick-order": {
    "objectType": "PickOrder",
    "primaryKey": "entityId"
  },
  "rebuild-edge-dispatcher": {
    "objectType": "EdgeDispatcher",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
