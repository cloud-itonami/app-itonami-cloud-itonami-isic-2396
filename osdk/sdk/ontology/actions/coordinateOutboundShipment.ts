import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateOutboundShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    pieceCount: {
      displayName: 'PieceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    qualityHoldFlag: {
      displayName: 'QualityHoldFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingStatus: {
      displayName: 'ShippingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Create or update an outbound dimension-stone shipment order linking finished batches to a destination.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationRegion: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pieceCount: ActionParam.PrimitiveType<'integer'>;

    readonly qualityHoldFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update an outbound dimension-stone shipment order linking finished batches to a destination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateOutboundShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateOutboundShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update an outbound dimension-stone shipment order linking finished batches to a destination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} pieceCount
 * @param {ActionParam.PrimitiveType<"boolean">} [qualityHoldFlag]
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"string">} [shippingStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateOutboundShipment extends ActionDefinition<coordinateOutboundShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateOutboundShipment';
    description: 'Create or update an outbound dimension-stone shipment order linking finished batches to a destination.';
    displayName: 'Coordinate Outbound Shipment';
    modifiedEntities: {
      ShipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateOutboundShipment.ParamsDefinition;
    rid: 'ri.action.coordinate-outbound-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-outbound-shipment';

    signatures: coordinateOutboundShipment.Signatures;
  };
  apiName: 'coordinateOutboundShipment';
  type: 'action';
  unsanitizedApiName: 'coordinate-outbound-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateOutboundShipment: coordinateOutboundShipment = {
  apiName: 'coordinateOutboundShipment',
  type: 'action',
  unsanitizedApiName: 'coordinate-outbound-shipment',
  osdkMetadata: $osdkMetadata,
};
