import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildEdgeDispatcher {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatcherName: {
      displayName: 'DispatcherName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastBuildAt: {
      displayName: 'LastBuildAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceFile: {
      displayName: 'SourceFile';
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
    upstreamHostname: {
      displayName: 'UpstreamHostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a rebuild of the specified edge dispatcher, updating the lastBuildAt timestamp and verifying that the upstream hostname is reachable.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatcherName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBuildAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upstreamHostname: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a rebuild of the specified edge dispatcher, updating the lastBuildAt timestamp and verifying that the upstream hostname is reachable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildEdgeDispatcher.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildEdgeDispatcher.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a rebuild of the specified edge dispatcher, updating the lastBuildAt timestamp and verifying that the upstream hostname is reachable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatcherName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} upstreamHostname
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildEdgeDispatcher extends ActionDefinition<rebuildEdgeDispatcher.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildEdgeDispatcher';
    description: 'Triggers a rebuild of the specified edge dispatcher, updating the lastBuildAt timestamp and verifying that the upstream hostname is reachable.';
    displayName: 'Rebuild Edge Dispatcher';
    modifiedEntities: {
      EdgeDispatcher: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildEdgeDispatcher.ParamsDefinition;
    rid: 'ri.action.rebuild-edge-dispatcher';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-edge-dispatcher';

    signatures: rebuildEdgeDispatcher.Signatures;
  };
  apiName: 'rebuildEdgeDispatcher';
  type: 'action';
  unsanitizedApiName: 'rebuild-edge-dispatcher';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildEdgeDispatcher: rebuildEdgeDispatcher = {
  apiName: 'rebuildEdgeDispatcher',
  type: 'action',
  unsanitizedApiName: 'rebuild-edge-dispatcher',
  osdkMetadata: $osdkMetadata,
};
