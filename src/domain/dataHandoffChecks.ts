import { requirePayload, type CheckResult, type Evidence, type Finding } from "./types";

export function checkDataHandoff(evidence: readonly Evidence[]): CheckResult {
  const contract = requirePayload(evidence, "batch-contract");
  const batch = requirePayload(evidence, "batch");
  const manifest = requirePayload(evidence, "manifest");
  const owner = requirePayload(evidence, "owner");
  const countMatches = manifest.declaredRows === batch.rows.length;
  const versionsMatch = batch.contractVersion === contract.version && manifest.contractVersion === contract.version;
  const findings: Finding[] = [
    { id: "row-count", status: countMatches ? "pass" : "review", label: `Row count · ${batch.rows.length} / ${manifest.declaredRows} ${countMatches ? "matched" : "mismatch"}`, detail: "Observed batch rows compared with declared manifest count.", evidenceIds: ["BATCH-031", "MANIFEST-031"], ruleId: "DH-01", firstVisibleStage: "compare" },
    { id: "contract-version", status: versionsMatch ? "pass" : "review", label: versionsMatch ? `Contract ${contract.version} matched` : "Contract mismatch", detail: "Required contract compared with batch and manifest labels.", evidenceIds: ["CONTRACT-031", "BATCH-031", "MANIFEST-031"], ruleId: "DH-02", firstVisibleStage: "compare" },
  ];
  const frequencies = new Map<string, number>();
  for (const row of batch.rows) frequencies.set(row.record_id, (frequencies.get(row.record_id) ?? 0) + 1);
  let passing = 0;
  for (const [index, row] of batch.rows.entries()) {
    const issues: string[] = [];
    if (typeof row.record_id !== "string" || !row.record_id.trim()) issues.push("Missing record_id");
    else if (frequencies.get(row.record_id)! > 1) issues.push("Duplicate record_id");
    if (typeof row.amount_minor !== "number" || !Number.isInteger(row.amount_minor)) issues.push("Type mismatch: amount_minor must be an integer");
    if (row.currency === null || row.currency === "") issues.push("Missing currency");
    else if (!contract.currencies.includes(row.currency)) issues.push("Currency outside contract");
    if (!issues.length) passing++;
    findings.push({
      id: `row-${index}`, status: issues.length ? "review" : "pass",
      label: `${row.record_id || `Row ${index + 1}`} · ${issues.length ? issues.join("; ") : "Passed"}`,
      detail: issues.length ? "Original row retained. Review required; no correction inferred." : "Required fields, uniqueness, integer amount and currency checked.",
      evidenceIds: ["BATCH-031", "CONTRACT-031", ...(issues.some(i => i.startsWith("Type mismatch")) ? ["MAP-031"] : [])],
      ruleId: "DH-03", firstVisibleStage: "check",
    });
  }
  const mapping = evidence.find(e => e.id === "MAP-031");
  if (mapping?.availability !== "present") findings.push({ id: "mapping", status: "missing", label: "Mapping evidence unavailable", detail: "Separate evidence issue, not an additional row error. No decimal-to-minor-unit conversion inferred.", evidenceIds: ["MAP-031"], ruleId: "DH-04", firstVisibleStage: "check" });
  const reviewCount = batch.rows.length - passing;
  return {
    findings, summary: `${reviewCount} rows require review`,
    comparison: [
      { label: "Received / declared", value: `${batch.rows.length} / ${manifest.declaredRows}`, detail: countMatches ? "Row count matched" : "Row count mismatch" },
      { label: "Contract checks", value: `${passing} passing · ${reviewCount} require review`, detail: "Mapping evidence tracked separately." },
    ],
    checklist: findings.filter(f => f.ruleId === "DH-03" && f.status === "review").map(f => `Review ${f.label}.`).concat(mapping?.availability !== "present" ? ["Request approved MAP-031 mapping; do not infer conversion."] : []),
    nextOwner: owner.team,
    boundary: "Draft handoff only. No rows edited, units converted or messages sent.",
  };
}
