import { stages, type WorkflowDefinition } from "../domain/types";

// Fictional contract, batch, mapping and owner. No row is repaired or converted.
export const dataHandoff: WorkflowDefinition = {
  id: "data-handoff", label: "Data handoff",
  subtitle: "Compare an interface contract with a delivered batch.",
  basis: "assumed-extension", stages, initialEvidenceId: "BATCH-031",
  evidence: [
    { id: "BATCH-031", workflowId: "data-handoff", kind: "Delivered batch", label: "Four synthetic records", synthetic: true, availability: "present", payload: { type: "batch", contractVersion: "v3", rows: [
      { record_id: "SYN-301", amount_minor: 12500, currency: "USD" },
      { record_id: "SYN-302", amount_minor: 8900, currency: "EUR" },
      { record_id: "SYN-303", amount_minor: 4200, currency: null },
      { record_id: "SYN-304", amount_minor: "125.50", currency: "GBP" },
    ] } },
    { id: "CONTRACT-031", workflowId: "data-handoff", kind: "Interface contract", label: "Required schema / v3", synthetic: true, availability: "present", payload: { type: "batch-contract", version: "v3", fields: { record_id: "nonempty string, unique", amount_minor: "integer", currency: "one of USD, EUR, GBP" }, currencies: ["USD", "EUR", "GBP"] } },
    { id: "MANIFEST-031", workflowId: "data-handoff", kind: "Manifest", label: "Declared delivery", synthetic: true, availability: "present", payload: { type: "manifest", batch: "BATCH-031", declaredRows: 4, contractVersion: "v3" } },
    { id: "OWNER-031", workflowId: "data-handoff", kind: "Owner record", label: "Handoff recipient", synthetic: true, availability: "present", payload: { type: "owner", team: "Team D", scope: "Synthetic batch interface" } },
    { id: "MAP-031", workflowId: "data-handoff", kind: "Expected evidence", label: "Approved unit mapping", synthetic: true, availability: "missing", expected: "Approved decimal-to-minor-unit mapping. No conversion can be inferred." },
  ],
};
