import { changeImpact } from "../data/changeImpact";
import { releaseEvidence } from "../data/releaseEvidence";
import { dataHandoff } from "../data/dataHandoff";
import { checkChangeImpact } from "./changeImpactChecks";
import { checkReleaseEvidence } from "./releaseEvidenceChecks";
import { checkDataHandoff } from "./dataHandoffChecks";
import { stages, type WorkflowId } from "./types";

export const workflows = [changeImpact, releaseEvidence, dataHandoff];
export function workflowById(id: WorkflowId) {
  return workflows.find(w => w.id === id)!;
}
export function deriveWorkflowView(id: WorkflowId, stepIndex: number) {
  const workflow = workflowById(id);
  const result = id === "change-impact" ? checkChangeImpact(workflow.evidence)
    : id === "release-evidence" ? checkReleaseEvidence(workflow.evidence) : checkDataHandoff(workflow.evidence);
  const stage = stages[stepIndex];
  return {
    workflow, result, stage,
    visibleFindings: result.findings.filter(f => stages.indexOf(f.firstVisibleStage) <= stepIndex),
    presentCount: workflow.evidence.filter(e => e.availability === "present").length,
    missingCount: workflow.evidence.filter(e => e.availability === "missing").length,
  };
}
