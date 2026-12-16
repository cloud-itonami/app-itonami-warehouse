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

export const objSkuRecord = defineObject({
  apiName: "SkuRecord",
  displayName: "SKU Record",
  pluralDisplayName: "SKU Records",
  description: "A stock-keeping unit registered in the warehouse catalogue, carrying identity, weight, and validation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    unitWeightKg: dbl(),
    hazmatClass: str(),
    registeredAt: ts(),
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

export const objInventoryLot = defineObject({
  apiName: "InventoryLot",
  displayName: "Inventory Lot",
  pluralDisplayName: "Inventory Lots",
  description: "A physical lot of goods held in the warehouse, linked to a SKU and tracking quantity and location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    quantityOnHand: int(),
    binLocation: str(),
    receivedAt: ts(),
    isLocked: bool(),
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

export const objPutawayTask = defineObject({
  apiName: "PutawayTask",
  displayName: "Putaway Task",
  pluralDisplayName: "Putaway Tasks",
  description: "A task instructing warehouse staff to move received goods from the dock to a storage bin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCode: str(),
    sourceDock: str(),
    targetBin: str(),
    initiatedAt: ts(),
    completedAt: ts(),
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

export const objPickOrder = defineObject({
  apiName: "PickOrder",
  displayName: "Pick Order",
  pluralDisplayName: "Pick Orders",
  description: "An order to retrieve specific quantities of SKUs from inventory for shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    requestedQuantity: int(),
    createdBy: str(),
    shippedAt: ts(),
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

export const objEdgeDispatcher = defineObject({
  apiName: "EdgeDispatcher",
  displayName: "Edge Dispatcher",
  pluralDisplayName: "Edge Dispatchers",
  description: "A Cloudflare Worker edge function that routes XRPC method calls to upstream warehouse services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatcherName: str(),
    upstreamUrl: str(),
    isDeployed: bool(),
    lastRebuildAt: ts(),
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

export const objXrpcMethod = defineObject({
  apiName: "XrpcMethod",
  displayName: "XRPC Method",
  pluralDisplayName: "XRPC Methods",
  description: "An XRPC method definition exposed by the warehouse edge surface, such as registerSku, putaway, pick, or getInventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodId: str(),
    inputSchema: str(),
    outputSchema: str(),
    isAvailable: bool(),
    registeredAt: ts(),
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

export const linkSkuRecordHasInventoryLot = defineLink({
  apiName: "skuRecordHasInventoryLot",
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

export const linkInventoryLotAssignedPutawayTask = defineLink({
  apiName: "inventoryLotAssignedPutawayTask",
  one: {
    object: objInventoryLot,
    metadata: {
      apiName: "putawayTasks",
      displayName: "putawayTasks",
      pluralDisplayName: "putawayTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPutawayTask,
    metadata: {
      apiName: "inventoryLot",
      displayName: "inventoryLot",
      pluralDisplayName: "inventoryLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPickOrderReferencesSkuRecord = defineLink({
  apiName: "pickOrderReferencesSkuRecord",
  one: {
    object: objPickOrder,
    metadata: {
      apiName: "referencedSkuRecords",
      displayName: "referencedSkuRecords",
      pluralDisplayName: "referencedSkuRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuRecord,
    metadata: {
      apiName: "pickOrder",
      displayName: "pickOrder",
      pluralDisplayName: "pickOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeDispatcherRoutesXrpcMethod = defineLink({
  apiName: "edgeDispatcherRoutesXrpcMethod",
  one: {
    object: objEdgeDispatcher,
    metadata: {
      apiName: "routedXrpcMethods",
      displayName: "routedXrpcMethods",
      pluralDisplayName: "routedXrpcMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcMethod,
    metadata: {
      apiName: "edgeDispatcher",
      displayName: "edgeDispatcher",
      pluralDisplayName: "edgeDispatcher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPutawayTaskUpdatesInventoryLot = defineLink({
  apiName: "putawayTaskUpdatesInventoryLot",
  one: {
    object: objPutawayTask,
    metadata: {
      apiName: "updatedInventoryLots",
      displayName: "updatedInventoryLots",
      pluralDisplayName: "updatedInventoryLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryLot,
    metadata: {
      apiName: "putawayTask",
      displayName: "putawayTask",
      pluralDisplayName: "putawayTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiWarehouseOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiWarehouseOpsGovernedRecords",
      displayName: "itonamiWarehouseOpsGovernedRecords",
      pluralDisplayName: "itonamiWarehouseOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuRecord,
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
  apiName: "itonamiWarehouseOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiWarehouseOpsDomainItems",
      displayName: "itonamiWarehouseOpsDomainItems",
      pluralDisplayName: "itonamiWarehouseOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewSku = defineCreateObjectAction({
  objectType: objSkuRecord,
  apiName: "register-new-sku",
  displayName: "Register New SKU",
  description: "Registers a new stock-keeping unit in the warehouse catalogue, computing the validation digest and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    unitWeightKg: reqDbl(),
    hazmatClass: reqStr(),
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
  description: "Creates a putaway task to move received goods from the dock to a designated storage bin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    sourceDock: reqStr(),
    targetBin: reqStr(),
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
  description: "Marks a putaway task as completed and updates the target inventory lot bin location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    sourceDock: reqStr(),
    targetBin: reqStr(),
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
  description: "Creates a new pick order specifying quantities of SKUs to retrieve from inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    requestedQuantity: reqInt(),
    createdBy: reqStr(),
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
  description: "Marks a pick order as shipped, recording the shipment timestamp and decrementing inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    requestedQuantity: reqInt(),
    createdBy: reqStr(),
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
  description: "Triggers a rebuild of the edge dispatcher, updating the lastRebuildAt timestamp and re-validating upstream connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatcherName: reqStr(),
    upstreamUrl: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
