import { useReducer } from "react";
import { CommandBar } from "../components/CommandBar";
import { DemoFrame } from "../components/DemoFrame";
import { DiscoveryDialog } from "../components/DiscoveryDialog";
import { SourcesDialog } from "../components/SourcesDialog";
import { deriveWorkflowView } from "../domain/deriveWorkflowView";
import { stageNames } from "../domain/types";
import { demoReducer, initialState } from "../state/demoReducer";
import { usePlayback, useReducedMotion } from "../state/usePlayback";

export function App() {
  const [state, dispatch] = useReducer(demoReducer, initialState);
  const reducedMotion = useReducedMotion();
  usePlayback(state, dispatch, reducedMotion);
  const { workflow, stage, visibleFindings } = deriveWorkflowView(state.activeWorkflowId, state.stepIndex);
  return <div className="app">
    <CommandBar state={state} dispatch={dispatch} reducedMotion={reducedMotion} />
    <DemoFrame state={state} dispatch={dispatch} />
    <div className="sr-only" aria-live="polite" aria-atomic="true">{workflow.label}. Step {state.stepIndex + 1} of 7. {stageNames[stage]}. {visibleFindings.length} results visible.</div>
    {state.dialog === "discovery" && <DiscoveryDialog onClose={() => dispatch({ type: "dialog", dialog: null })} />}
    {state.dialog === "sources" && <SourcesDialog onClose={() => dispatch({ type: "dialog", dialog: null })} />}
  </div>;
}
