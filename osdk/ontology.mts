import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objQuarriedBlock = defineObject({
  apiName: "QuarriedBlock",
  displayName: "Quarried Block",
  pluralDisplayName: "Quarried Blocks",
  description: "A raw stone block received from a quarry for dimension-stone fabrication processing.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    stoneType: str(),
    blockWeightKg: dbl(),
    blockLengthMm: int(),
    blockWidthMm: int(),
    blockHeightMm: int(),
    quarryOrigin: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A logged batch of dimension-stone products moving through the fabrication line, tracking product type, weight, slab-thickness tolerance, and polish-gloss-level test results.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    batchWeightKg: dbl(),
    slabThicknessToleranceMm: dbl(),
    polishGlossLevel: int(),
    batchStatus: str(),
    logTimestamp: ts(),
    blockId: str(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationEquipment = defineObject({
  apiName: "FabricationEquipment",
  displayName: "Fabrication Equipment",
  pluralDisplayName: "Fabrication Equipments",
  description: "A piece of plant equipment such as a gang-saw, bridge-saw, wire-saw, polishing line, or CNC edge-profiling machine, with maintenance scheduling data.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    operatingHours: int(),
    lastMaintenanceDate: ts(),
    nextScheduledMaintenance: ts(),
    maintenanceOverdue: bool(),
    bladeWearPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record for finished dimension-stone products leaving the plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    pieceCount: int(),
    shippingStatus: str(),
    dispatchTimestamp: ts(),
    qualityHoldFlag: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue raised during plant operations, tracked from identification through resolution.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernCategory: str(),
    severityLevel: int(),
    reportedBy: str(),
    reportedTimestamp: ts(),
    resolvedTimestamp: ts(),
    isResolved: bool(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only record in the plant operations audit ledger, capturing every governed action taken by the advisor or operator.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorIdentity: str(),
    governorVerdict: str(),
    entryTimestamp: ts(),
    immutable: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockProcessedIntoBatch = defineLink({
  apiName: "blockProcessedIntoBatch",
  one: {
    object: objQuarriedBlock,
    metadata: {
      apiName: "sourceBlocks",
      displayName: "sourceBlocks",
      pluralDisplayName: "sourceBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkEquipmentUsedInBatch = defineLink({
  apiName: "equipmentUsedInBatch",
  one: {
    object: objFabricationEquipment,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "batchesProcessed",
      displayName: "batchesProcessed",
      pluralDisplayName: "batchesProcessed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkBatchShippedViaOrder = defineLink({
  apiName: "batchShippedViaOrder",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "sourceBatches",
      displayName: "sourceBatches",
      pluralDisplayName: "sourceBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkSafetyConcernRaisedOnEquipment = defineLink({
  apiName: "safetyConcernRaisedOnEquipment",
  one: {
    object: objFabricationEquipment,
    metadata: {
      apiName: "equipmentConcerns",
      displayName: "equipmentConcerns",
      pluralDisplayName: "equipmentConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "concernedEquipment",
      displayName: "concernedEquipment",
      pluralDisplayName: "concernedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkAuditEntryForBatch = defineLink({
  apiName: "auditEntryForBatch",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "sourceBatchesViaAuditEntryForBatch",
      displayName: "sourceBatchesViaAuditEntryForBatch",
      pluralDisplayName: "sourceBatchesViaAuditEntryForBatch",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with product-type, weight, slab-thickness-tolerance, and polish-gloss-level test results.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    batchWeightKg: reqDbl(),
    slabThicknessToleranceMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objFabricationEquipment,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Set or update the next scheduled maintenance date for a sawing-line or polishing-line piece of equipment.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    operatingHours: reqInt(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern against plant operations or equipment, assigning category and severity.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernCategory: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateOutboundShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "coordinate-outbound-shipment",
  displayName: "Coordinate Outbound Shipment",
  description: "Create or update an outbound dimension-stone shipment order linking finished batches to a destination.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    pieceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger recording a governed action and its governor verdict.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterQuarriedBlock = defineCreateObjectAction({
  objectType: objQuarriedBlock,
  apiName: "register-quarried-block",
  displayName: "Register Quarried Block",
  description: "Register a newly received quarried block with stone type, dimensions, weight, and quarry origin.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    stoneType: reqStr(),
    blockWeightKg: reqDbl(),
    blockLengthMm: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
