import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPickOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new pick order specifying items to retrieve from inventory, mirroring the pick XRPC method. Reserves quantities in the referenced InventoryLot and sets priority.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pick order specifying items to retrieve from inventory, mirroring the pick XRPC method. Reserves quantities in the referenced InventoryLot and sets priority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPickOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPickOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pick order specifying items to retrieve from inventory, mirroring the pick XRPC method. Reserves quantities in the referenced InventoryLot and sets priority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createPickOrder extends ActionDefinition<createPickOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPickOrder';
    description: 'Creates a new pick order specifying items to retrieve from inventory, mirroring the pick XRPC method. Reserves quantities in the referenced InventoryLot and sets priority.';
    displayName: 'Create Pick Order';
    modifiedEntities: {
      PickOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: createPickOrder.ParamsDefinition;
    rid: 'ri.action.create-pick-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-pick-order';

    signatures: createPickOrder.Signatures;
  };
  apiName: 'createPickOrder';
  type: 'action';
  unsanitizedApiName: 'create-pick-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPickOrder: createPickOrder = {
  apiName: 'createPickOrder',
  type: 'action',
  unsanitizedApiName: 'create-pick-order',
  osdkMetadata: $osdkMetadata,
};
