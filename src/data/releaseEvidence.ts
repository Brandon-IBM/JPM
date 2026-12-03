import { stages, type Evidence, type Suite, type WorkflowDefinition } from "../domain/types";

// Fictional demo policy, workflow, dataset, versions, thresholds and test artifacts.
function evaluation(id: string, suite: Suite, version: string, passed: number, total: number): Evidence {
  return { id, workflowId: "release-evidence", kind: "Test evidence", label: `${suite} / ${version}`, synthetic: true, availability: "present", payload: { type: "evaluation", workflow: "WF-020", version, dataset: "EVAL-020", suite, passed, total, approvedForComparison: true } };
}
export const releaseEvidence: WorkflowDefinition = {
  id: "release-evidence", label: "Release evidence",
  subtitle: "Compare approved test evidence across versions.",
  basis: "partial-draft", stages, initialEvidenceId: "POL-020",
  evidence: [
    { id: "POL-020", workflowId: "release-evidence", kind: "Demo policy", label: "Comparison & completeness rules", synthetic: true, availability: "present", payload: { type: "policy", workflow: "WF-020", baseline: "v1.4", candidate: "v1.5", requiredSuites: ["citation", "abstention", "access-boundary"], dataset: "EVAL-020", citationReviewThresholdPp: 2, missingBlocksCompletePacket: true, note: "Fictional demo rules, not company policy or regulatory requirements. Input acceptance is not release approval." } },
    evaluation("EV-CIT-14", "citation", "v1.4", 49, 50),
    evaluation("EV-CIT-15", "citation", "v1.5", 46, 50),
    evaluation("EV-ABS-14", "abstention", "v1.4", 20, 20),
    evaluation("EV-ABS-15", "abstention", "v1.5", 20, 20),
    evaluation("EV-ACL-14", "access-boundary", "v1.4", 30, 30),
    { id: "EV-ACL-15", workflowId: "release-evidence", kind: "Expected evidence", label: "access-boundary / v1.5", synthetic: true, availability: "missing", expected: "Candidate access-boundary evaluation for WF-020, v1.5, EVAL-020. Missing, not failed." },
  ],
};
