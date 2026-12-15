import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace QuarriedBlock {
  export type PropertyKeys =
    | 'blockHeightMm'
    | 'blockId'
    | 'blockLengthMm'
    | 'blockWeightKg'
    | 'blockWidthMm'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'quarryOrigin'
    | 'stoneType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceBlocks: ProductionBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockHeightMm'
     */
    readonly blockHeightMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BlockLengthMm'
     */
    readonly blockLengthMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlockWeightKg'
     */
    readonly blockWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlockWidthMm'
     */
    readonly blockWidthMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuarryOrigin'
     */
    readonly quarryOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoneType'
     */
    readonly stoneType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QuarriedBlock, QuarriedBlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarriedBlock.Props = keyof QuarriedBlock.Props,
  > = $Osdk.Instance<QuarriedBlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarriedBlock.Props = keyof QuarriedBlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuarriedBlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuarriedBlock';
  primaryKeyApiName: 'blockId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuarriedBlock.ObjectSet;
    props: QuarriedBlock.Props;
    linksType: QuarriedBlock.Links;
    strictProps: QuarriedBlock.StrictProps;
    requiredProps: 'blockId';
    apiName: 'QuarriedBlock';
    description: 'A raw stone block received from a quarry for dimension-stone fabrication processing.';
    displayName: 'Quarried Block';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceBlocks: $ObjectMetadata.Link<ProductionBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'blockId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockHeightMm'
       */
      blockHeightMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockLengthMm'
       */
      blockLengthMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockWeightKg'
       */
      blockWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockWidthMm'
       */
      blockWidthMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuarryOrigin'
       */
      quarryOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoneType'
       */
      stoneType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.QuarriedBlock';
    status: 'ACTIVE';
    titleProperty: 'blockId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuarriedBlock = {
  type: 'object',
  apiName: 'QuarriedBlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'blockId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuarriedBlock',
  },
} satisfies QuarriedBlock & { internalDoNotUseMetadata: { rid: string } } as QuarriedBlock;
