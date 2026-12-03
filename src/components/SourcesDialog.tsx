import { researchReferences } from "../data/researchReferences";
import { Dialog } from "./DiscoveryDialog";

export function SourcesDialog({ onClose }: { onClose: () => void }) {
  return <Dialog title="Context & sources" onClose={onClose} className="sources-dialog">
    <span className="status-label neutral">No live connections</span>
    <section className="source-dialog-section"><h3>Research references</h3>
      <p>Company-published context, not evidence of a workflow gap. Inspected sections describe existing AI and data capabilities. Compare with existing tools first.</p>
      <p className="text-secondary">Status describes page inspection, not independent verification. No adoption or performance claims are used.</p>
      <ul className="reference-list">{researchReferences.map(r => <li key={r.id}><div><a href={r.url} target="_blank" rel="noreferrer">{r.title}<span className="sr-only"> (opens in a new tab)</span></a><span className="verification-label">{r.status}</span></div><p>{r.note}</p></li>)}</ul>
    </section>
    <section className="source-dialog-section"><h3>Synthetic demo evidence</h3><p>All local records, applications, owners, policies and thresholds are fictional. Select Sources or linked findings to inspect them. Missing artifacts have no contents.</p><p>Change impact is the supplied primary concept. Release evidence is a narrow partial-draft interpretation. Data handoff is an assumed exploratory extension—not a confirmed need.</p></section>
    <section className="source-dialog-section"><h3>Boundaries</h3><p>No confirmed pain point, feedback, integration access or meeting commitment is asserted. No endorsement or official implementation approval. Human review is always required.</p></section>
  </Dialog>;
}
