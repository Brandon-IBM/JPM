import { useRef, type Dispatch, type KeyboardEvent } from "react";
import { workflows } from "../domain/deriveWorkflowView";
import type { DemoAction, DemoState } from "../state/demoReducer";

export function WorkflowTabs({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function handleKey(event: KeyboardEvent, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % workflows.length;
    else if (event.key === "ArrowLeft") next = (index + workflows.length - 1) % workflows.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = workflows.length - 1;
    else return;
    event.preventDefault();
    dispatch({ type: "switch", workflowId: workflows[next].id });
    refs.current[next]?.focus();
  }
  return <div role="tablist" aria-label="Workflow hypotheses" className="workflow-tabs">
    {workflows.map((w, index) => <button
      key={w.id} ref={el => { refs.current[index] = el; }} role="tab"
      id={`tab-${w.id}`} aria-controls="workflow-panel" aria-selected={state.activeWorkflowId === w.id}
      aria-label={w.label} tabIndex={state.activeWorkflowId === w.id ? 0 : -1}
      onKeyDown={event => handleKey(event, index)} onClick={() => dispatch({ type: "switch", workflowId: w.id })}
    ><span className="tab-number" aria-hidden="true">0{index + 1}</span>{w.label}</button>)}
  </div>;
}
