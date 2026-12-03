import type { Evidence } from "../domain/types";
import { Icon } from "./Icon";

export function SourceList({ evidence, selectedId, highlightedIds, onSelect }: {
  evidence: Evidence[]; selectedId: string | null; highlightedIds: string[]; onSelect: (id: string) => void;
}) {
  return <section className="panel sources-panel" aria-labelledby="sources-heading">
    <div className="panel-heading"><h2 id="sources-heading">Sources</h2><span className="count-label">{evidence.length} records</span></div>
    <div className="panel-scroll source-scroll">
      <p className="panel-kicker">LOCAL EVIDENCE</p>
      <ul className="source-list">
        {evidence.map(e => <li key={e.id}>
          <button aria-pressed={e.id === selectedId} aria-label={`Inspect ${e.id}${e.availability === "missing" ? ", evidence unavailable" : ""}`}
            className={`source-row ${selectedId === e.id ? "selected" : ""} ${highlightedIds.includes(e.id) ? "linked" : ""}`}
            onClick={() => onSelect(e.id)}>
            <span className={`source-symbol ${e.availability}`} aria-hidden="true">{e.availability === "missing" ? "?" : <Icon name="document" size={17} />}</span>
            <span className="source-info"><span className="source-id">{e.id}</span><span className="source-kind">{e.kind}</span></span>
            <span className={`availability ${e.availability}`}><span aria-hidden="true">{e.availability === "missing" ? "○" : "•"}</span><span className="sr-only">{e.availability === "missing" ? "Missing" : "Available"}</span></span>
          </button>
        </li>)}
      </ul>
      <div className="source-legend"><span>● Available</span><span>○ Missing</span></div>
    </div>
    <div className="panel-footnote">Snapshot only. No live connections.</div>
  </section>;
}
