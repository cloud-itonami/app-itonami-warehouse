<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-warehouse — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-warehouse-v1`
- **Display Name**: Itonami Warehouse Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiWarehouseOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiWarehouseOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SkuRecord` (PK: `entityId`) — A stock-keeping unit registered in the warehouse catalogue, carrying identity, weight, and validation state.
- `InventoryLot` (PK: `entityId`) — A physical lot of goods held in the warehouse, linked to a SKU and tracking quantity and location.
- `PutawayTask` (PK: `entityId`) — A task instructing warehouse staff to move received goods from the dock to a storage bin.
- `PickOrder` (PK: `entityId`) — An order to retrieve specific quantities of SKUs from inventory for shipment.
- `EdgeDispatcher` (PK: `entityId`) — A Cloudflare Worker edge function that routes XRPC method calls to upstream warehouse services.
- `XrpcMethod` (PK: `entityId`) — An XRPC method definition exposed by the warehouse edge surface, such as registerSku, putaway, pick, or getInventory.
