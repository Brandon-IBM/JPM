import type { CheckResult, Evidence, Finding, Stage } from "../domain/types";
import { Icon } from "./Icon";

export function FindingsPanel({ findings, result, stage, evidence, activeFindingId, onInspect }: {
  findings: Finding[]; result: CheckResult; stage: Stage; evidence: Evidence[]; activeFindingId: string | null; onInspect: (evidenceId: string, findingId: string) => void;
}) {
  return <section className="panel findings-panel" aria-labelledby="checks-heading">
    <div className="panel-heading"><h2 id="checks-heading">Checks &amp; review</h2><span className="count-label">{findings.length ? `${findings.length} results` : "Pending"}</span></div>
    <div className="panel-scroll findings-scroll">
      {!findings.length ? <div className="pending-checks"><span className="outlined-icon"><Icon name="check" size={22} /></span><h3>Evidence before conclusions.</h3><p>Step through the records to compare scope and surface exceptions.</p><ol><li>Compare recorded inputs</li><li>Run deterministic checks</li><li>Prepare human review</li></ol><p className="inline-note">Results are bounded by the supplied synthetic snapshot.</p></div> : <>
        <p className="panel-kicker">{stage === "human-review" ? "REVIEW PACKET" : "DETERMINISTIC RESULTS"}</p>
        {findings.map(f => <article key={f.id} className={`finding ${f.status} ${f.id === activeFindingId ? "active" : ""}`}>
          <button className="finding-trigger" aria-label={`Inspect finding: ${f.label}`} aria-expanded={f.id === activeFindingId} onClick={() => onInspect(f.evidenceIds[0], f.id)}>
            <span className={`finding-status ${f.status}`} aria-hidden="true">{f.status === "pass" ? "✓" : f.status === "missing" ? "?" : "!"}</span>
            <span><strong>{f.label}</strong><span className="finding-meta">{f.status === "pass" ? "Check passed" : f.status === "missing" ? "Evidence gap" : "Review required"}<span>{f.ruleId}</span></span></span>
          </button>
          {activeFindingId === f.id && <div className="finding-detail"><p>{f.detail}</p><div className="evidence-links">{f.evidenceIds.map(id => <button key={id} className={evidence.find(e => e.id === id)?.availability === "missing" ? "missing-link" : ""} onClick={() => onInspect(id, f.id)}>{id}{evidence.find(e => e.id === id)?.availability === "missing" ? " · Missing" : ""}</button>)}</div></div>}
        </article>)}
      </>}
    </div>
    <div className="review-boundary"><span className="eyebrow">Next owner</span><strong>{stage === "sources" || stage === "extract" ? "Human reviewer" : result.nextOwner}</strong><p>Reviewer decision required</p><small>No approval or action is automated.</small></div>
  </section>;
}
