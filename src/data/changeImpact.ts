import { stages, type WorkflowDefinition } from "../domain/types";

// All identifiers, systems, owners and artifacts in this fixture are fictional.
export const changeImpact: WorkflowDefinition = {
  id: "change-impact",
  label: "Change impact",
  subtitle: "Trace a contract change to owners and tests.",
  basis: "supplied-concept",
  stages,
  initialEvidenceId: "CHG-014",
  evidence: [
    { id: "CHG-014", workflowId: "change-impact", kind: "Change", label: "Response field rename", synthetic: true, availability: "present", payload: { type: "change", api: "API-007", fromVersion: "1", toVersion: "2", removedField: "account_ref", addedField: "account_id", note: "Proposed rename; old field removed in v2." } },
    { id: "SPEC-007-V1", workflowId: "change-impact", kind: "Contract", label: "API-007 / version 1", synthetic: true, availability: "present", payload: { type: "contract", api: "API-007", version: "1", requiredFields: { account_ref: "string" } } },
    { id: "SPEC-007-V2", workflowId: "change-impact", kind: "Contract", label: "API-007 / version 2", synthetic: true, availability: "present", payload: { type: "contract", api: "API-007", version: "2", requiredFields: { account_id: "string" } } },
    { id: "DEP-007", workflowId: "change-impact", kind: "Dependency export", label: "Recorded relationships", synthetic: true, availability: "present", payload: { type: "dependencies", edges: [{ from: "API-007", to: "APP-101" }, { from: "API-007", to: "APP-102" }, { from: "APP-102", to: "APP-103" }] } },
    { id: "APP-101", workflowId: "change-impact", kind: "Application", label: "Synthetic portal", synthetic: true, availability: "present", payload: { type: "application", name: "Synthetic portal", owner: "Team A", fieldsRead: ["account_ref"], receives: [] } },
    { id: "APP-102", workflowId: "change-impact", kind: "Application", label: "Synthetic batch adapter", synthetic: true, availability: "present", payload: { type: "application", name: "Synthetic batch adapter", owner: null, fieldsRead: ["account_ref"], receives: [] } },
    { id: "APP-103", workflowId: "change-impact", kind: "Application", label: "Synthetic archive", synthetic: true, availability: "present", payload: { type: "application", name: "Synthetic archive", owner: "Team C", fieldsRead: [], receives: ["daily_summary"] } },
    { id: "TEST-101", workflowId: "change-impact", kind: "Test evidence", label: "Portal migration coverage", synthetic: true, availability: "present", payload: { type: "test", applicationId: "APP-101", api: "API-007", version: "2", field: "account_id", result: "passed" } },
    { id: "TEST-102", workflowId: "change-impact", kind: "Expected evidence", label: "Adapter migration coverage", synthetic: true, availability: "missing", expectedFor: { applicationId: "APP-102" }, expected: "Required migration coverage for APP-102, API-007 version 2, account_id." },
  ],
};
