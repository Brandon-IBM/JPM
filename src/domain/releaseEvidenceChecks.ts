import { requirePayload, type CheckResult, type Evidence, type Finding } from "./types";

export function checkReleaseEvidence(evidence: readonly Evidence[]): CheckResult {
  const policy = requirePayload(evidence, "policy");
  const policyId = evidence.find(e => e.payload?.type === "policy")!.id;
  const findings: Finding[] = [];
  const comparison: CheckResult["comparison"] = [];
  for (const suite of policy.requiredSuites) {
    const baseline = evidence.filter(e => e.payload?.type === "evaluation" && e.payload.suite === suite && e.payload.version === policy.baseline);
    const candidate = evidence.filter(e => e.payload?.type === "evaluation" && e.payload.suite === suite && e.payload.version === policy.candidate);
    const expected = evidence.filter(e => e.availability === "missing" && e.label.startsWith(suite)).map(e => e.id);
    const ids = [...baseline.map(e => e.id), ...candidate.map(e => e.id), ...expected, policyId];
    if (!baseline.length || !candidate.length) {
      findings.push({ id: `suite-${suite}`, status: "missing", label: `${suite} · Evidence unavailable`, detail: "Required comparison artifact missing, not failed. Complete packet blocked.", evidenceIds: ids, ruleId: "RE-03", firstVisibleStage: "check" });
      comparison.push({ label: suite, value: "Evidence unavailable", detail: "No difference calculated." });
      continue;
    }
    const valid = [...baseline, ...candidate].every(e => {
      if (e.payload?.type !== "evaluation") return false;
      const p = e.payload;
      return p.workflow === policy.workflow && p.dataset === policy.dataset && p.approvedForComparison
        && Number.isInteger(p.passed) && Number.isInteger(p.total) && p.total > 0 && p.passed >= 0 && p.passed <= p.total;
    });
    const b = baseline[0].payload;
    const c = candidate[0].payload;
    if (!valid || baseline.length !== 1 || candidate.length !== 1 || b?.type !== "evaluation" || c?.type !== "evaluation") {
      findings.push({ id: `suite-${suite}`, status: "review", label: `${suite} · Not comparable`, detail: "Check workflow, version, dataset, input acceptance, unique artifacts and valid counts before comparison.", evidenceIds: ids, ruleId: "RE-01", firstVisibleStage: "compare" });
      comparison.push({ label: suite, value: "Not comparable", detail: "No difference calculated." });
      continue;
    }
    const oldRate = b.passed / b.total * 100;
    const newRate = c.passed / c.total * 100;
    const decline = Number((oldRate - newRate).toFixed(6));
    const review = suite === "citation" && decline > policy.citationReviewThresholdPp;
    const deltaLabel = decline === 0 ? "Unchanged" : `${Math.abs(decline)}-percentage-point ${decline > 0 ? "decline" : "increase"}`;
    comparison.push({ label: suite, value: `${oldRate}% → ${newRate}%`, detail: deltaLabel });
    findings.push({ id: `suite-${suite}`, status: review ? "review" : "pass", label: `${suite} · ${deltaLabel}`, detail: `${b.passed}/${b.total} → ${c.passed}/${c.total}. Same ${policy.dataset} dataset; inputs accepted for comparison only.${review ? ` Decline exceeds the demo ${policy.citationReviewThresholdPp}-point threshold.` : ""}`, evidenceIds: ids, ruleId: suite === "citation" ? "RE-02" : "RE-01", firstVisibleStage: "compare" });
  }
  const incomplete = findings.some(f => f.status === "missing" || f.label.includes("Not comparable"));
  return {
    findings, comparison,
    summary: incomplete ? "Review packet incomplete" : "Review packet assembled · decision required",
    checklist: [
      ...findings.filter(f => f.status === "review").map(f => `Assess ${f.label.split(" · ")[0]} comparison.`),
      ...findings.filter(f => f.status === "missing").map(f => `Request missing ${f.label.split(" · ")[0]} evidence.`),
    ],
    nextOwner: "Human release reviewer",
    boundary: "No automated release, governance certification or safety approval.",
  };
}
