import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerQuarriedBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockHeightMm: {
      displayName: 'BlockHeightMm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockLengthMm: {
      displayName: 'BlockLengthMm';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    blockWeightKg: {
      displayName: 'BlockWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    blockWidthMm: {
      displayName: 'BlockWidthMm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    quarryOrigin: {
      displayName: 'QuarryOrigin';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stoneType: {
      displayName: 'StoneType';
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
   * Register a newly received quarried block with stone type, dimensions, weight, and quarry origin.
   */
  export interface Params {
    readonly blockHeightMm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly blockId: ActionParam.PrimitiveType<'string'>;

    readonly blockLengthMm: ActionParam.PrimitiveType<'integer'>;

    readonly blockWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly blockWidthMm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quarryOrigin?: ActionParam.PrimitiveType<'string'> | null;

    readonly stoneType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a newly received quarried block with stone type, dimensions, weight, and quarry origin.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerQuarriedBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerQuarriedBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a newly received quarried block with stone type, dimensions, weight, and quarry origin.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [blockHeightMm]
 * @param {ActionParam.PrimitiveType<"string">} blockId
 * @param {ActionParam.PrimitiveType<"integer">} blockLengthMm
 * @param {ActionParam.PrimitiveType<"double">} blockWeightKg
 * @param {ActionParam.PrimitiveType<"integer">} [blockWidthMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [quarryOrigin]
 * @param {ActionParam.PrimitiveType<"string">} stoneType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerQuarriedBlock extends ActionDefinition<registerQuarriedBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerQuarriedBlock';
    description: 'Register a newly received quarried block with stone type, dimensions, weight, and quarry origin.';
    displayName: 'Register Quarried Block';
    modifiedEntities: {
      QuarriedBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: registerQuarriedBlock.ParamsDefinition;
    rid: 'ri.action.register-quarried-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-quarried-block';

    signatures: registerQuarriedBlock.Signatures;
  };
  apiName: 'registerQuarriedBlock';
  type: 'action';
  unsanitizedApiName: 'register-quarried-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerQuarriedBlock: registerQuarriedBlock = {
  apiName: 'registerQuarriedBlock',
  type: 'action',
  unsanitizedApiName: 'register-quarried-block',
  osdkMetadata: $osdkMetadata,
};
