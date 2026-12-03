import type { CheckResult, Evidence, Payload, Stage } from "../domain/types";
import { stageNames } from "../domain/types";
import { DiscoverySummary } from "./DiscoveryDialog";
import { HumanReview } from "./HumanReview";
import { Icon } from "./Icon";

function Fields({ entries }: { entries: [string, React.ReactNode][] }) {
  return <dl className="record-fields">{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
function PayloadContent({ payload: p }: { payload: Payload }) {
  switch (p.type) {
    case "change": return <>
      <div className="field-diff"><div><span className="diff-label">REMOVED IN V{p.toVersion}</span><code>{p.removedField}</code><span>required string</span></div><span className="diff-arrow"><Icon name="arrow" size={22} /></span><div><span className="diff-label">REQUIRED IN V{p.toVersion}</span><code>{p.addedField}</code><span>required string</span></div></div>
      <Fields entries={[["Synthetic API", p.api], ["Proposed version", `${p.fromVersion} → ${p.toVersion}`]]} />
      <p className="record-note">{p.note}</p>
    </>;
    case "contract": return <><Fields entries={[["Synthetic API", p.api], ["Contract version", p.version]]} /><h4 className="section-label">Required response fields</h4><pre className="code-surface">{JSON.stringify(p.requiredFields, null, 2)}</pre></>;
    case "dependencies": return <><p className="record-note">Recorded dependency edges</p><div className="dependency-edges">{p.edges.map((edge, i) => <div key={`${edge.from}-${edge.to}-${i}`}><code>{edge.from}</code><Icon name="arrow" /><code>{edge.to}</code></div>)}</div><p className="inline-note">No dependency listed does not mean no dependency exists. Downstream scope needs human confirmation.</p></>;
    case "application": return <><Fields entries={[["Synthetic application", p.name], ["Owner", p.owner ?? <span className="status-label missing">Missing owner</span>], ["Fields read", p.fieldsRead.join(", ") || "No field listed"], ["Receives", p.receives.join(", ") || "Not specified in export"]]} /><p className="inline-note">Application export only. Unlisted relationships are not proof of absence.</p></>;
    case "test": return <Fields entries={[["Application", p.applicationId], ["Synthetic API", p.api], ["Contract version", p.version], ["Covered field", <code>{p.field}</code>], ["Recorded result", p.result]]} />;
    case "policy": return <><p className="policy-notice">Fictional demo rules · Not company policy</p><Fields entries={[["Synthetic workflow", p.workflow], ["Versions", `${p.baseline} → ${p.candidate}`], ["Required dataset", p.dataset], ["Required suites", p.requiredSuites.join(", ")], ["Citation review threshold", `Decline greater than ${p.citationReviewThresholdPp} percentage points`], ["Completeness", "Missing required evidence blocks a complete packet"]]} /><p className="inline-note">{p.note}</p></>;
    case "evaluation": return <><div className="evaluation-result"><span className="eyebrow">Recorded result</span><strong>{p.passed}<span> / {p.total}</span></strong><span>passed</span></div><Fields entries={[["Synthetic workflow", p.workflow], ["Version", p.version], ["Dataset", p.dataset], ["Suite", p.suite], ["approvedForComparison", String(p.approvedForComparison)]]} /><p className="inline-note">Input acceptance only. This does not mean the release is approved.</p></>;
    case "batch-contract": return <><Fields entries={[["Contract version", p.version], ...Object.entries(p.fields)]} /><p className="inline-note">Check original values. Do not infer or execute a conversion.</p></>;
    case "batch": return <><Fields entries={[["Labeled contract", p.contractVersion], ["Observed rows", String(p.rows.length)]]} /><div className="table-overflow"><table className="batch-table"><caption className="sr-only">Original synthetic batch records, unmodified</caption><thead><tr><th>record_id</th><th>amount_minor</th><th>currency</th></tr></thead><tbody>{p.rows.map((row, i) => <tr key={i}><td>{row.record_id}</td><td><code>{typeof row.amount_minor === "string" ? `"${row.amount_minor}"` : row.amount_minor}</code></td><td>{row.currency ?? <span className="null-value">null</span>}</td></tr>)}</tbody></table></div><p className="inline-note">Original values shown. Quotation marks indicate a string, not an integer.</p></>;
    case "manifest": return <Fields entries={[["Batch", p.batch], ["Declared rows", String(p.declaredRows)], ["Contract version", p.contractVersion]]} />;
    case "owner": return <Fields entries={[["Fictional owner", p.team], ["Scope", p.scope]]} />;
  }
}
export function RecordViewer({ record, stage, result, presentCount, missingCount, handoff }: { record: Evidence; stage: Stage; result: CheckResult; presentCount: number; missingCount: number; handoff: boolean }) {
  return <section className="panel record-panel" aria-labelledby="record-heading">
    <div className="panel-heading"><h2 id="record-heading">Selected record</h2><span className="count-label">Synthetic evidence</span></div>
    <div className="panel-scroll record-scroll">
      <div className="stage-context">
        <span className="eyebrow">{stageNames[stage]}</span>
        {stage === "sources" && <p>{presentCount} available records · {missingCount} missing. Select any source to inspect it.</p>}
        {stage === "extract" && <p>Read the structured fields below. Missing values remain explicit.</p>}
        {["compare", "check", "findings"].includes(stage) && <><p>{result.summary}</p><div className="comparison-cards">{result.comparison.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong><small>{item.detail}</small></div>)}</div></>}
        {stage === "human-review" && <><p>{result.summary}</p><HumanReview result={result} handoff={handoff} /></>}
        {stage === "discuss" && <><p>{result.summary}</p><DiscoverySummary /></>}
      </div>
      <article className={`evidence-content ${record.availability}`} aria-label={`Record ${record.id}`}>
        <div className="record-title-line"><span className="record-type">{record.kind}</span><span className={`status-label ${record.availability === "missing" ? "missing" : "neutral"}`}>{record.availability === "missing" ? "Unavailable" : "Available"}</span></div>
        <h3 className="record-id">{record.id}</h3><p className="record-description">{record.label}</p>
        {record.availability === "present" ? <PayloadContent payload={record.payload} /> : <div className="missing-content"><span className="missing-mark" aria-hidden="true">?</span><h4>Evidence unavailable</h4><p>Expected: {record.expected}</p><p className="text-secondary">No contents supplied. Nothing inferred.</p></div>}
      </article>
    </div>
    <div className="panel-footnote"><Icon name="document" size={13} /> Inspectable source · Original synthetic values</div>
  </section>;
}
