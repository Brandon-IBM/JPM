import type { Dispatch } from "react";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { WorkflowTabs } from "./WorkflowTabs";
import { PlaybackControls } from "./PlaybackControls";
import { ProgressIndicator } from "./ProgressIndicator";
import { Icon } from "./Icon";

export function CommandBar({ state, dispatch, reducedMotion }: { state: DemoState; dispatch: Dispatch<DemoAction>; reducedMotion: boolean }) {
  return <header className="command-bar">
    <div className="top-line">
      <div><p className="eyebrow">Workflow hypotheses</p><h1>JP Morgan Demo</h1></div>
      <div className="header-actions">
        <button className="quiet-button" onClick={() => dispatch({ type: "dialog", dialog: "sources" })}><Icon name="info" />Context &amp; sources</button>
        <button className="primary-button" onClick={() => dispatch({ type: "dialog", dialog: "discovery" })}>Let’s discuss<Icon name="arrow" /></button>
      </div>
    </div>
    <WorkflowTabs state={state} dispatch={dispatch} />
    <div className="transport-bar">
      <PlaybackControls state={state} dispatch={dispatch} reducedMotion={reducedMotion} />
      <ProgressIndicator stepIndex={state.stepIndex} />
    </div>
    {reducedMotion && <p className="motion-note">Reduced motion · Manual stepping enabled</p>}
  </header>;
}
