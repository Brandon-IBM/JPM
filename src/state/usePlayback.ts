import { useEffect, useState, type Dispatch } from "react";
import type { DemoAction, DemoState } from "./demoReducer";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}
export function usePlayback(state: DemoState, dispatch: Dispatch<DemoAction>, reducedMotion: boolean) {
  useEffect(() => {
    if (reducedMotion) dispatch({ type: "pause" });
  }, [reducedMotion, dispatch]);
  useEffect(() => {
    if (state.playback !== "playing" || state.dialog || reducedMotion || state.stepIndex >= 5) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), 2500);
    return () => window.clearTimeout(timer);
  }, [state.playback, state.dialog, state.stepIndex, state.activeWorkflowId, reducedMotion, dispatch]);
}
