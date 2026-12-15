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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4662 under ADR-2608130100 and ADR-0093.",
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

export const objMetalOrder = defineObject({
  apiName: "MetalOrder",
  displayName: "Metal Order",
  pluralDisplayName: "Metal Orders",
  description: "A purchase or sales order for bulk base or precious metals and metal ores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metalType: str(),
    quantityTonnes: dbl(),
    unitPriceUsd: dbl(),
    orderDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyDiligence = defineObject({
  apiName: "CounterpartyDiligence",
  displayName: "Counterparty Diligence Record",
  pluralDisplayName: "Counterparty Diligence Records",
  description: "Per-jurisdiction regulatory verification record for a trading counterparty including sanctions screening and credit clearance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    counterpartyName: str(),
    jurisdiction: str(),
    sanctionsScreeningPassed: bool(),
    creditClearancePassed: bool(),
    diligenceDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConflictMineralsProvenance = defineObject({
  apiName: "ConflictMineralsProvenance",
  displayName: "Conflict Minerals Provenance Record",
  pluralDisplayName: "Conflict Minerals Provenance Records",
  description: "Chain-of-custody provenance verification for conflict minerals (tin, tantalum, tungsten, gold) sourcing compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mineralType: str(),
    originCountry: str(),
    chainOfCustodyVerified: bool(),
    responsibleSourcingCertified: bool(),
    verificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBulkDispatch = defineObject({
  apiName: "BulkDispatch",
  displayName: "Bulk Dispatch Record",
  pluralDisplayName: "Bulk Dispatch Records",
  description: "Dispatch record for bulk metal or ore shipment from warehouse to counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchDate: ts(),
    destinationFacility: str(),
    transportMode: str(),
    tonnesShipped: dbl(),
    dispatchComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement Record",
  pluralDisplayName: "Invoice Settlement Records",
  description: "Invoice and payment settlement record for a completed metal wholesale transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    totalAmountUsd: dbl(),
    paymentDueDate: ts(),
    settled: bool(),
    settlementDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradingGovernor = defineObject({
  apiName: "TradingGovernor",
  displayName: "Trading Governor",
  pluralDisplayName: "Trading Governors",
  description: "Governance entity that enforces regulatory, sanctions, and provenance rules across the metal wholesale lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    sanctionsListVersion: str(),
    conflictMineralsPolicyActive: bool(),
    lastPolicyUpdate: ts(),
    enforcementLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasDiligence = defineLink({
  apiName: "orderHasDiligence",
  one: {
    object: objMetalOrder,
    metadata: {
      apiName: "diligenceRecords",
      displayName: "diligenceRecords",
      pluralDisplayName: "diligenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyDiligence,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasProvenance = defineLink({
  apiName: "orderHasProvenance",
  one: {
    object: objMetalOrder,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConflictMineralsProvenance,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchedAs = defineLink({
  apiName: "orderDispatchedAs",
  one: {
    object: objMetalOrder,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBulkDispatch,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchSettledBy = defineLink({
  apiName: "dispatchSettledBy",
  one: {
    object: objBulkDispatch,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEnforcesOrder = defineLink({
  apiName: "governorEnforcesOrder",
  one: {
    object: objTradingGovernor,
    metadata: {
      apiName: "governedOrders",
      displayName: "governedOrders",
      pluralDisplayName: "governedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMetalOrder,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeMetalOrder = defineCreateObjectAction({
  objectType: objMetalOrder,
  apiName: "intake-metal-order",
  displayName: "Intake Metal Order",
  description: "Create a new metal order record with initial status set to intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metalType: reqStr(),
    quantityTonnes: reqDbl(),
    unitPriceUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterpartySanctions = defineCreateObjectAction({
  objectType: objCounterpartyDiligence,
  apiName: "screen-counterparty-sanctions",
  displayName: "Screen Counterparty Sanctions",
  description: "Run sanctions screening against a counterparty and update screening result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    counterpartyName: reqStr(),
    jurisdiction: reqStr(),
    sanctionsScreeningPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyConflictMineralsProvenance = defineCreateObjectAction({
  objectType: objConflictMineralsProvenance,
  apiName: "verify-conflict-minerals-provenance",
  displayName: "Verify Conflict Minerals Provenance",
  description: "Execute chain-of-custody verification for a conflict minerals sourcing record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mineralType: reqStr(),
    originCountry: reqStr(),
    chainOfCustodyVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchBulkShipment = defineCreateObjectAction({
  objectType: objBulkDispatch,
  apiName: "dispatch-bulk-shipment",
  displayName: "Dispatch Bulk Shipment",
  description: "Create and confirm a bulk metal or ore dispatch record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchDate: reqTs(),
    destinationFacility: reqStr(),
    transportMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoicePayment = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice-payment",
  displayName: "Settle Invoice Payment",
  description: "Record payment receipt and mark the invoice as settled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmountUsd: reqDbl(),
    paymentDueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objTradingGovernor,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Update the active governor policy set including sanctions list version and enforcement level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    sanctionsListVersion: reqStr(),
    conflictMineralsPolicyActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
