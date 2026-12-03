import type { CheckResult } from "../domain/types";

export function HumanReview({ result, handoff }: { result: CheckResult; handoff: boolean }) {
  return <section className="human-review" aria-label={handoff ? "Draft handoff note" : "Draft review checklist"}>
    <div className="review-heading"><span className="status-label review">Review required</span><span className="draft-label">DRAFT</span></div>
    <h3>{handoff ? `Handoff note to ${result.nextOwner}` : "Checklist ready"}</h3>
    <ul>{result.checklist.length ? result.checklist.map((item, i) => <li key={`${i}-${item}`}><span aria-hidden="true" className="check-box" />{item}</li>) : <li>Assess the available packet and confirm scope.</li>}</ul>
    <p className="boundary-copy">{result.boundary}</p>
  </section>;
}
