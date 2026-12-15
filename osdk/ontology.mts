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
  description: "Common governed interface for cloud-itonami/app-itonami-warehouse under ADR-2608130100 and ADR-0093.",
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

export const objSkuRecord = defineObject({
  apiName: "SkuRecord",
  displayName: "SKU Record",
  pluralDisplayName: "SKU Records",
  description: "A stock-keeping unit registered through the registerSku XRPC method, representing a distinct product identifier in the warehouse inventory system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    productDescription: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryLot = defineObject({
  apiName: "InventoryLot",
  displayName: "Inventory Lot",
  pluralDisplayName: "Inventory Lots",
  description: "A specific lot of inventory tracked by the warehouse system, holding quantity and location data for a given SKU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    quantityOnHand: int(),
    quantityReserved: int(),
    storageZone: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPutawayTask = defineObject({
  apiName: "PutawayTask",
  displayName: "Putaway Task",
  pluralDisplayName: "Putaway Tasks",
  description: "A warehouse task created by the putaway XRPC method, directing placement of received goods into designated storage locations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCode: str(),
    destinationBin: str(),
    status: str(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPickOrder = defineObject({
  apiName: "PickOrder",
  displayName: "Pick Order",
  pluralDisplayName: "Pick Orders",
  description: "An order created by the pick XRPC method, specifying items to be retrieved from warehouse storage for fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    priority: int(),
    status: str(),
    requestedAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDispatcher = defineObject({
  apiName: "EdgeDispatcher",
  displayName: "Edge Dispatcher",
  pluralDisplayName: "Edge Dispatchers",
  description: "A Cloudflare Worker dispatcher entry point that routes XRPC method calls to upstream business logic, such as src/app.ts or src/xrpc-dispatcher.ts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatcherName: str(),
    sourceFile: str(),
    upstreamHostname: str(),
    isDeployed: bool(),
    lastBuildAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcMethod = defineObject({
  apiName: "XrpcMethod",
  displayName: "XRPC Method",
  pluralDisplayName: "XRPC Methods",
  description: "An XRPC method exposed by the warehouse edge surface, such as registerSku, putaway, pick, or getInventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    routePath: str(),
    isReachable: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSkuHasInventoryLot = defineLink({
  apiName: "skuHasInventoryLot",
  one: {
    object: objSkuRecord,
    metadata: {
      apiName: "inventoryLots",
      displayName: "inventoryLots",
      pluralDisplayName: "inventoryLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryLot,
    metadata: {
      apiName: "skuRecord",
      displayName: "skuRecord",
      pluralDisplayName: "skuRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPutawayTaskTargetsSku = defineLink({
  apiName: "putawayTaskTargetsSku",
  one: {
    object: objPutawayTask,
    metadata: {
      apiName: "targetedSkus",
      displayName: "targetedSkus",
      pluralDisplayName: "targetedSkus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuRecord,
    metadata: {
      apiName: "putawayTasks",
      displayName: "putawayTasks",
      pluralDisplayName: "putawayTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPickOrderDrawsFromLot = defineLink({
  apiName: "pickOrderDrawsFromLot",
  one: {
    object: objPickOrder,
    metadata: {
      apiName: "sourceLots",
      displayName: "sourceLots",
      pluralDisplayName: "sourceLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryLot,
    metadata: {
      apiName: "pickOrders",
      displayName: "pickOrders",
      pluralDisplayName: "pickOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeDispatcherServesMethod = defineLink({
  apiName: "edgeDispatcherServesMethod",
  one: {
    object: objEdgeDispatcher,
    metadata: {
      apiName: "servedMethods",
      displayName: "servedMethods",
      pluralDisplayName: "servedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcMethod,
    metadata: {
      apiName: "servingDispatcher",
      displayName: "servingDispatcher",
      pluralDisplayName: "servingDispatcher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXrpcMethodInvokesSku = defineLink({
  apiName: "xrpcMethodInvokesSku",
  one: {
    object: objXrpcMethod,
    metadata: {
      apiName: "invokedSkus",
      displayName: "invokedSkus",
      pluralDisplayName: "invokedSkus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuRecord,
    metadata: {
      apiName: "invokingMethod",
      displayName: "invokingMethod",
      pluralDisplayName: "invokingMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewSku = defineCreateObjectAction({
  objectType: objSkuRecord,
  apiName: "register-new-sku",
  displayName: "Register New SKU",
  description: "Creates a new SKU record in the warehouse ontology, mirroring the registerSku XRPC method. Validates that the SKU code is unique and sets the registeredAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    productDescription: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePutaway = defineCreateObjectAction({
  objectType: objPutawayTask,
  apiName: "initiate-putaway",
  displayName: "Initiate Putaway",
  description: "Creates a new putaway task linking a received SKU to a destination bin, mirroring the putaway XRPC method. Sets status to pending and records the creation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    destinationBin: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompletePutaway = defineCreateObjectAction({
  objectType: objPutawayTask,
  apiName: "complete-putaway",
  displayName: "Complete Putaway",
  description: "Marks a putaway task as completed, updates the completedAt timestamp, and increments the quantityOnHand of the associated InventoryLot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    destinationBin: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreatePickOrder = defineCreateObjectAction({
  objectType: objPickOrder,
  apiName: "create-pick-order",
  displayName: "Create Pick Order",
  description: "Creates a new pick order specifying items to retrieve from inventory, mirroring the pick XRPC method. Reserves quantities in the referenced InventoryLot and sets priority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    priority: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShipPickOrder = defineCreateObjectAction({
  objectType: objPickOrder,
  apiName: "ship-pick-order",
  displayName: "Ship Pick Order",
  description: "Updates a pick order status to shipped, decrements the quantityOnHand of source InventoryLots, and records the fulfillment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    priority: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildEdgeDispatcher = defineCreateObjectAction({
  objectType: objEdgeDispatcher,
  apiName: "rebuild-edge-dispatcher",
  displayName: "Rebuild Edge Dispatcher",
  description: "Triggers a rebuild of the specified edge dispatcher, updating the lastBuildAt timestamp and verifying that the upstream hostname is reachable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatcherName: reqStr(),
    sourceFile: reqStr(),
    upstreamHostname: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
