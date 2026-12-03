import { requirePayload, type CheckResult, type Evidence, type Finding } from "./types";

export function checkChangeImpact(evidence: readonly Evidence[]): CheckResult {
  const change = requirePayload(evidence, "change");
  const contracts = evidence.filter(e => e.availability === "present" && e.payload.type === "contract");
  const before = contracts.find(e => e.availability === "present" && e.payload.type === "contract" && e.payload.api === change.api && e.payload.version === change.fromVersion);
  const after = contracts.find(e => e.availability === "present" && e.payload.type === "contract" && e.payload.api === change.api && e.payload.version === change.toVersion);
  if (before?.payload?.type !== "contract" || after?.payload?.type !== "contract") throw new Error("Both contract versions are required");
  const candidateFields = after.payload.requiredFields;
  const removed = Object.keys(before.payload.requiredFields).filter(field => !(field in candidateFields));
  const graph = requirePayload(evidence, "dependencies");
  const visited = new Set([change.api]);
  const queue = [{ id: change.api, depth: 0 }];
  const reachable: { id: string; depth: number }[] = [];
  while (queue.length) {
    const node = queue.shift()!;
    for (const edge of graph.edges.filter(e => e.from === node.id)) {
      if (visited.has(edge.to)) continue;
      visited.add(edge.to);
      const next = { id: edge.to, depth: node.depth + 1 };
      reachable.push(next);
      queue.push(next);
    }
  }
  const findings: Finding[] = [{
    id: "contract-diff", status: removed.length ? "review" : "pass",
    label: removed.length ? "Breaking-contract candidate" : "No required field removed",
    detail: removed.length ? `Removed required field: ${removed.join(", ")}. Recorded evidence only; not exhaustive impact detection.` : "No required field removal in the supplied contracts.",
    evidenceIds: [before.id, after.id, "CHG-014"], ruleId: "CI-01", firstVisibleStage: "compare",
  }];
  let directCount = 0;
  let downstreamCount = 0;
  for (const node of reachable) {
    const record = evidence.find(e => e.id === node.id);
    if (record?.payload?.type !== "application") continue;
    const app = record.payload;
    if (node.depth > 1) {
      downstreamCount++;
      findings.push({ id: `scope-${record.id}`, status: "review", label: `${record.id} · Downstream—confirm scope`, detail: `Receives ${app.receives.join(", ") || "unspecified data"}. Not established as broken.`, evidenceIds: ["DEP-007", record.id], ruleId: "CI-02", firstVisibleStage: "check" });
      continue;
    }
    if (!app.fieldsRead.some(field => removed.includes(field))) continue;
    directCount++;
    const test = evidence.find(e => e.availability === "present" && e.payload.type === "test"
      && e.payload.applicationId === record.id && e.payload.api === change.api
      && e.payload.version === change.toVersion && e.payload.field === change.addedField && e.payload.result === "passed");
    const relatedTests = evidence.filter(e => e.payload?.type === "test" ? e.payload.applicationId === record.id
      : e.availability === "missing" && e.expectedFor?.applicationId === record.id);
    findings.push({
      id: `test-${record.id}`, status: test ? "pass" : "missing",
      label: `${record.id} · ${test ? "Evidence matched" : "Missing migration evidence"}`,
      detail: `Directly affected: reads ${app.fieldsRead.join(", ")}. Match requires application, API, version ${change.toVersion}, field ${change.addedField} and a passed result.`,
      evidenceIds: [record.id, "DEP-007", after.id, ...(test ? [test.id] : relatedTests.map(e => e.id))], ruleId: "CI-03", firstVisibleStage: "check",
    });
    if (!app.owner) findings.push({ id: `owner-${record.id}`, status: "missing", label: `${record.id} · Missing owner`, detail: "No owner recorded in the supplied application export.", evidenceIds: [record.id], ruleId: "CI-04", firstVisibleStage: "check" });
  }
  return {
    findings,
    summary: `${directCount} direct consumers · ${downstreamCount} downstream scope question${downstreamCount === 1 ? "" : "s"}`,
    comparison: [
      { label: "Required response field", value: `${Object.keys(before.payload.requiredFields).join(", ")} → ${Object.keys(after.payload.requiredFields).join(", ")}`, detail: `${change.api} · version ${change.fromVersion} → ${change.toVersion}` },
      { label: "Recorded impact", value: `${directCount} direct · ${downstreamCount} downstream`, detail: "Graph traversed with a visited set. No dependency listed does not mean no dependency exists." },
    ],
    checklist: [
      ...findings.filter(f => f.ruleId === "CI-02").map(() => "Confirm downstream scope."),
      ...findings.filter(f => f.ruleId === "CI-04").map(f => `Assign ${f.evidenceIds[0]} owner.`),
      ...findings.filter(f => f.ruleId === "CI-03" && f.status === "missing").map(f => `Obtain ${f.evidenceIds[0]} migration evidence.`),
    ],
    nextOwner: findings.some(f => f.ruleId === "CI-04")
      ? `Change reviewer · ${findings.filter(f => f.ruleId === "CI-04").map(f => f.evidenceIds[0]).join(", ")} owner unassigned`
      : "Change reviewer",
    boundary: "Draft checklist only. No code generated; change not approved.",
  };
}
