import type { Dispatch } from "react";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { Icon } from "./Icon";

export function PlaybackControls({ state, dispatch, reducedMotion }: { state: DemoState; dispatch: Dispatch<DemoAction>; reducedMotion: boolean }) {
  const playing = state.playback === "playing";
  return <div className="playback" role="group" aria-label="Playback controls">
    <button disabled={state.stepIndex === 0} onClick={() => dispatch({ type: "previous" })}><Icon name="previous" /><span>Previous</span></button>
    <button className="play-button" disabled={state.stepIndex >= 5 || reducedMotion} title={reducedMotion ? "Automatic playback disabled for reduced motion; use Next." : undefined} onClick={() => dispatch({ type: playing ? "pause" : "play" })}><Icon name={playing ? "pause" : "play"} />{playing ? "Pause" : "Play"}</button>
    <button className="next-button" disabled={state.stepIndex === 6} onClick={() => dispatch({ type: "next" })}><span>{state.stepIndex === 5 ? "Next: Discuss" : "Next"}</span><Icon name="next" /></button>
    <span className="control-divider" />
    <button onClick={() => dispatch({ type: "reset" })}><Icon name="reset" />Reset</button>
  </div>;
}
