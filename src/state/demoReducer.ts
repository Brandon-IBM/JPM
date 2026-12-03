import { workflowById } from "../domain/deriveWorkflowView";
import { stages, type WorkflowId } from "../domain/types";

export type DemoState = {
  activeWorkflowId: WorkflowId;
  stepIndex: number;
  playback: "paused" | "playing";
  selectedEvidenceId: string | null;
  activeFindingId: string | null;
  dialog: null | "discovery" | "sources";
};
export type DemoAction =
  | { type: "switch"; workflowId: WorkflowId }
  | { type: "previous" | "next" | "reset" | "play" | "pause" | "tick" }
  | { type: "select"; evidenceId: string; findingId?: string }
  | { type: "dialog"; dialog: DemoState["dialog"] };

export const initialState: DemoState = {
  activeWorkflowId: "change-impact", stepIndex: 0, playback: "paused",
  selectedEvidenceId: "CHG-014", activeFindingId: null, dialog: null,
};
export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "switch":
      return { ...initialState, activeWorkflowId: action.workflowId, selectedEvidenceId: workflowById(action.workflowId).initialEvidenceId };
    case "reset":
      return { ...state, stepIndex: 0, playback: "paused", selectedEvidenceId: workflowById(state.activeWorkflowId).initialEvidenceId, activeFindingId: null, dialog: null };
    case "previous":
      return { ...state, stepIndex: Math.max(0, state.stepIndex - 1), playback: "paused", activeFindingId: null };
    case "next":
      return { ...state, stepIndex: Math.min(stages.length - 1, state.stepIndex + 1), playback: "paused", activeFindingId: null };
    case "play":
      return { ...state, playback: state.stepIndex >= 5 || state.dialog ? "paused" : "playing" };
    case "pause":
      return { ...state, playback: "paused" };
    case "tick": {
      if (state.playback !== "playing" || state.dialog) return state;
      const stepIndex = Math.min(5, state.stepIndex + 1);
      return { ...state, stepIndex, playback: stepIndex === 5 ? "paused" : "playing", activeFindingId: null };
    }
    case "select":
      if (!workflowById(state.activeWorkflowId).evidence.some(e => e.id === action.evidenceId)) {
        throw new Error(`Unknown evidence ${action.evidenceId} for ${state.activeWorkflowId}`);
      }
      return { ...state, selectedEvidenceId: action.evidenceId, activeFindingId: action.findingId ?? null, playback: "paused" };
    case "dialog":
      return { ...state, dialog: action.dialog, playback: "paused" };
  }
}
