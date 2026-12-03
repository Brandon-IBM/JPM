import { useEffect, useRef, type Dispatch } from "react";
import { deriveWorkflowView } from "../domain/deriveWorkflowView";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { SourceList } from "./SourceList";
import { RecordViewer } from "./RecordViewer";
import { FindingsPanel } from "./FindingsPanel";
import { Disclosure } from "./Disclosure";

export function DemoFrame({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  const { workflow, result, stage, visibleFindings, presentCount, missingCount } = deriveWorkflowView(state.activeWorkflowId, state.stepIndex);
  const record = workflow.evidence.find(e => e.id === state.selectedEvidenceId)!;
  const activeFinding = visibleFindings.find(f => f.id === state.activeFindingId);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector(".record-scroll")?.scrollTo({ top: 0 });
  }, [state.stepIndex, state.activeWorkflowId]);
  function inspect(evidenceId: string, findingId?: string) {
    dispatch({ type: "select", evidenceId, findingId });
    const scroll = ref.current?.querySelector(".record-scroll");
    const content = ref.current?.querySelector<HTMLElement>(".evidence-content");
    scroll?.scrollTo({ top: state.stepIndex >= 2 && content ? content.offsetTop : 0 });
  }
  return <main id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${workflow.id}`} tabIndex={0} ref={ref}>
    <div className="workflow-intro"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h2>{workflow.label}</h2>{workflow.basis === "assumed-extension" && <span className="exploratory-label">Exploratory concept</span>}<span className="intro-separator" aria-hidden="true" /><p>{workflow.subtitle}</p></div><span className="local-label">BROWSER-ONLY DEMO</span></div>
    <div className="frame-shell">
      <div className="frame-chrome"><Disclosure /><span className="boundary-label">Reviewer decision required</span></div>
      <div className="demo-frame">
        <SourceList evidence={workflow.evidence} selectedId={state.selectedEvidenceId} highlightedIds={activeFinding?.evidenceIds ?? []} onSelect={evidenceId => inspect(evidenceId, activeFinding?.evidenceIds.includes(evidenceId) ? activeFinding.id : undefined)} />
        <RecordViewer record={record} stage={stage} result={result} presentCount={presentCount} missingCount={missingCount} handoff={workflow.id === "data-handoff"} />
        <FindingsPanel findings={visibleFindings} result={result} stage={stage} evidence={workflow.evidence} activeFindingId={state.activeFindingId} onInspect={inspect} />
      </div>
    </div>
  </main>;
}
