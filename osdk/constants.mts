export const REPO_FULL_NAME = "cloud-itonami/app-itonami-warehouse" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-warehouse-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiwarehouseops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWarehouse" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Warehouse Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the dormant Itonami warehouse-management edge surface covering SKU registration, inventory lots, putaway tasks, pick orders, edge dispatchers, and XRPC method routing." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiWarehouseOpsToRepositoryAnchor",
    "fromObject": "SkuRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiWarehouseOpsToCanonicalParent",
    "fromObject": "SkuRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-warehouse-ops-osdk/1" as const;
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
