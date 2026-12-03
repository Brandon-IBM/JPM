export type WorkflowId = "change-impact" | "release-evidence" | "data-handoff";
export const stages = ["sources", "extract", "compare", "check", "findings", "human-review", "discuss"] as const;
export type Stage = (typeof stages)[number];
export const stageNames: Record<Stage, string> = {
  sources: "Sources", extract: "Extract", compare: "Compare", check: "Check",
  findings: "Findings", "human-review": "Human review", discuss: "Discuss",
};
export type Suite = "citation" | "abstention" | "access-boundary";
export type BatchRow = { record_id: string; amount_minor: number | string; currency: string | null };
export type Payload =
  | { type: "change"; api: string; fromVersion: string; toVersion: string; removedField: string; addedField: string; note: string }
  | { type: "contract"; api: string; version: string; requiredFields: Record<string, string> }
  | { type: "dependencies"; edges: { from: string; to: string }[] }
  | { type: "application"; name: string; owner: string | null; fieldsRead: string[]; receives: string[] }
  | { type: "test"; applicationId: string; api: string; version: string; field: string; result: "passed" | "failed" }
  | { type: "policy"; workflow: string; baseline: string; candidate: string; requiredSuites: Suite[]; dataset: string; citationReviewThresholdPp: number; missingBlocksCompletePacket: true; note: string }
  | { type: "evaluation"; workflow: string; version: string; dataset: string; suite: Suite; passed: number; total: number; approvedForComparison: boolean }
  | { type: "batch-contract"; version: string; fields: { record_id: string; amount_minor: string; currency: string }; currencies: string[] }
  | { type: "batch"; contractVersion: string; rows: BatchRow[] }
  | { type: "manifest"; batch: string; declaredRows: number; contractVersion: string }
  | { type: "owner"; team: string; scope: string };

type EvidenceBase = { id: string; workflowId: WorkflowId; kind: string; label: string; synthetic: true };
export type Evidence = EvidenceBase & (
  | { availability: "present"; payload: Payload }
  | { availability: "missing"; expected: string; expectedFor?: { applicationId: string }; payload?: never }
);
export type Finding = {
  id: string;
  status: "pass" | "review" | "missing";
  label: string;
  detail: string;
  evidenceIds: string[];
  ruleId: string;
  firstVisibleStage: Stage;
};
export type WorkflowDefinition = {
  id: WorkflowId;
  label: string;
  subtitle: string;
  basis: "supplied-concept" | "partial-draft" | "assumed-extension";
  evidence: Evidence[];
  stages: typeof stages;
  initialEvidenceId: string;
};
export type CheckResult = {
  findings: Finding[];
  summary: string;
  comparison: { label: string; value: string; detail: string }[];
  checklist: string[];
  nextOwner: string;
  boundary: string;
};

export function requirePayload<T extends Payload["type"]>(evidence: readonly Evidence[], type: T): Extract<Payload, { type: T }> {
  const record = evidence.find(e => e.availability === "present" && e.payload.type === type);
  if (!record || record.availability !== "present" || record.payload.type !== type) {
    throw new Error(`Required synthetic ${type} record unavailable`);
  }
  // The discriminant is checked above; Extract preserves each caller's specific payload.
  return record.payload as Extract<Payload, { type: T }>;
}
