import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { changeImpact } from "../src/data/changeImpact";
import { releaseEvidence } from "../src/data/releaseEvidence";
import { dataHandoff } from "../src/data/dataHandoff";
import { researchReferences } from "../src/data/researchReferences";
import { checkChangeImpact } from "../src/domain/changeImpactChecks";
import { checkReleaseEvidence } from "../src/domain/releaseEvidenceChecks";
import { checkDataHandoff } from "../src/domain/dataHandoffChecks";

describe("Change impact", () => {
  it("finds two direct consumers, one downstream scope question, and APP-102 gaps", () => {
    const result = checkChangeImpact(changeImpact.evidence);
    expect(result.summary).toBe("2 direct consumers · 1 downstream scope question");
    expect(result.findings.find(f => f.id === "test-APP-101")?.status).toBe("pass");
    expect(result.findings.find(f => f.id === "test-APP-102")).toMatchObject({ status: "missing", evidenceIds: expect.arrayContaining(["TEST-102"]) });
    expect(result.findings.find(f => f.id === "owner-APP-102")?.status).toBe("missing");
    expect(result.findings.find(f => f.id === "scope-APP-103")).toMatchObject({ status: "review", label: "APP-103 · Downstream—confirm scope" });
    expect(result.checklist).toEqual(["Confirm downstream scope.", "Assign APP-102 owner.", "Obtain APP-102 migration evidence."]);
  });
  it("terminates cycles and deduplicates dependencies", () => {
    const evidence = structuredClone(changeImpact.evidence);
    const graph = evidence.find(e => e.payload?.type === "dependencies")!.payload;
    if (graph?.type !== "dependencies") throw new Error("Missing fixture");
    graph.edges.push({ from: "APP-103", to: "API-007" }, { from: "APP-102", to: "APP-103" });
    expect(checkChangeImpact(evidence)).toEqual(checkChangeImpact(changeImpact.evidence));
  });
  it.each(["applicationId", "api", "version", "field", "result"] as const)("rejects nonmatching test %s", key => {
    const evidence = structuredClone(changeImpact.evidence);
    const test = evidence.find(e => e.id === "TEST-101")!.payload;
    if (test?.type !== "test") throw new Error("Missing fixture");
    if (key === "result") test.result = "failed";
    else test[key] = "mismatch";
    expect(checkChangeImpact(evidence).findings.find(f => f.id === "test-APP-101")?.status).toBe("missing");
  });
  it("uses actual contract fields and consumed fields, not hardcoded consumer totals", () => {
    const evidence = structuredClone(changeImpact.evidence);
    const contract = evidence.find(e => e.id === "SPEC-007-V2")!.payload;
    if (contract?.type !== "contract") throw new Error("Missing fixture");
    contract.requiredFields.account_ref = "string";
    const result = checkChangeImpact(evidence);
    expect(result.findings.find(f => f.id === "contract-diff")?.status).toBe("pass");
    expect(result.summary).toMatch(/^0 direct/);
  });
});

describe("Release evidence", () => {
  it("computes the decline, unchanged suite and missing-not-failed evidence", () => {
    const result = checkReleaseEvidence(releaseEvidence.evidence);
    expect(result.comparison).toContainEqual({ label: "citation", value: "98% → 92%", detail: "6-percentage-point decline" });
    expect(result.findings.find(f => f.id === "suite-citation")?.status).toBe("review");
    expect(result.findings.find(f => f.id === "suite-abstention")).toMatchObject({ status: "pass", label: "abstention · Unchanged" });
    expect(result.findings.find(f => f.id === "suite-access-boundary")).toMatchObject({ status: "missing", evidenceIds: ["EV-ACL-14", "EV-ACL-15", "POL-020"] });
    expect(result.summary).toBe("Review packet incomplete");
  });
  it.each(["dataset", "workflow", "approval", "counts", "version"] as const)("does not calculate invalid %s comparisons", change => {
    const evidence = structuredClone(releaseEvidence.evidence);
    const p = evidence.find(e => e.id === "EV-CIT-15")!.payload;
    if (p?.type !== "evaluation") throw new Error("Missing fixture");
    if (change === "approval") p.approvedForComparison = false;
    else if (change === "counts") p.total = 0;
    else p[change] = "mismatch";
    const result = checkReleaseEvidence(evidence);
    expect(result.comparison.find(c => c.label === "citation")?.value).not.toContain("%");
    expect(result.summary).toBe("Review packet incomplete");
  });
  it("reviews declines strictly greater than the fictional threshold", () => {
    const evidence = structuredClone(releaseEvidence.evidence);
    const p = evidence.find(e => e.id === "EV-CIT-15")!.payload;
    if (p?.type !== "evaluation") throw new Error("Missing fixture");
    p.passed = 48;
    expect(checkReleaseEvidence(evidence).findings.find(f => f.id === "suite-citation")?.status).toBe("pass");
    p.passed = 47;
    expect(checkReleaseEvidence(evidence).findings.find(f => f.id === "suite-citation")?.status).toBe("review");
  });
});

describe("Data handoff", () => {
  it("counts row issues separately from missing mapping and never changes rows", () => {
    const original = structuredClone(dataHandoff.evidence);
    const result = checkDataHandoff(dataHandoff.evidence);
    expect(result.summary).toBe("2 rows require review");
    expect(result.findings.find(f => f.id === "row-count")?.label).toBe("Row count · 4 / 4 matched");
    expect(result.findings.filter(f => f.ruleId === "DH-03" && f.status === "pass")).toHaveLength(2);
    expect(result.findings.find(f => f.id === "row-2")?.label).toContain("Missing currency");
    expect(result.findings.find(f => f.id === "row-3")).toMatchObject({ status: "review", evidenceIds: ["BATCH-031", "CONTRACT-031", "MAP-031"] });
    expect(result.findings.find(f => f.id === "mapping")?.status).toBe("missing");
    expect(dataHandoff.evidence).toEqual(original);
  });
  it("checks uniqueness, nonempty IDs, integer amounts, allowed currencies and metadata", () => {
    const evidence = structuredClone(dataHandoff.evidence);
    const p = evidence.find(e => e.id === "BATCH-031")!.payload;
    if (p?.type !== "batch") throw new Error("Missing fixture");
    p.rows[1].record_id = p.rows[0].record_id;
    p.rows[2].record_id = " ";
    p.rows[0].amount_minor = 1.5;
    p.rows[1].currency = "CAD";
    p.contractVersion = "v2";
    p.rows.pop();
    const result = checkDataHandoff(evidence);
    expect(result.findings.find(f => f.id === "row-count")?.status).toBe("review");
    expect(result.findings.find(f => f.id === "contract-version")?.status).toBe("review");
    expect(result.summary).toBe("3 rows require review");
    expect(result.findings.find(f => f.id === "row-1")?.label).toContain("Currency outside contract");
  });
});

it("keeps documented research URLs and verification statuses in sync with the dialog", () => {
  const notes = readFileSync("docs/research.md", "utf8");
  for (const r of researchReferences) {
    expect(notes).toContain(r.url);
    expect(notes).toContain(`**${r.id}. ${r.title}** — \`${r.status}\``);
  }
});
