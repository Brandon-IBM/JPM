import { describe, expect, it } from "vitest";
import { demoReducer as reduce, initialState, type DemoState } from "../src/state/demoReducer";
import { deriveWorkflowView } from "../src/domain/deriveWorkflowView";
import type { WorkflowId } from "../src/domain/types";

describe("Playback reducer", () => {
  it("starts on change impact, sources, paused, with the change selected", () => {
    expect(initialState).toMatchObject({ activeWorkflowId: "change-impact", stepIndex: 0, playback: "paused", selectedEvidenceId: "CHG-014" });
    expect(reduce(initialState, { type: "previous" }).stepIndex).toBe(0);
  });
  it("autoplay stops at human review and requires explicit Next for Discuss", () => {
    let s = reduce(initialState, { type: "play" });
    for (let i = 0; i < 12; i++) s = reduce(s, { type: "tick" });
    expect(s).toMatchObject({ stepIndex: 5, playback: "paused" });
    expect(reduce(s, { type: "play" }).playback).toBe("paused");
    s = reduce(s, { type: "next" });
    expect(s.stepIndex).toBe(6);
    expect(reduce(s, { type: "next" }).stepIndex).toBe(6);
  });
  it.each(["previous", "next", "reset"] as const)("%s pauses and moves only as specified", type => {
    const s: DemoState = { ...initialState, stepIndex: 3, playback: "playing", selectedEvidenceId: "APP-102" };
    const result = reduce(s, { type });
    expect(result.playback).toBe("paused");
    expect(result.stepIndex).toBe(type === "previous" ? 2 : type === "next" ? 4 : 0);
    if (type === "reset") expect(result.selectedEvidenceId).toBe("CHG-014");
  });
  it.each(["release-evidence", "data-handoff", "change-impact"] as WorkflowId[])("switching to %s resets selection, review and timer state", workflowId => {
    const result = reduce({ ...initialState, stepIndex: 4, playback: "playing", activeFindingId: "test-APP-102" }, { type: "switch", workflowId });
    expect(result).toMatchObject({ activeWorkflowId: workflowId, stepIndex: 0, playback: "paused", activeFindingId: null });
    expect(result.selectedEvidenceId).toBe(workflowId === "change-impact" ? "CHG-014" : workflowId === "release-evidence" ? "POL-020" : "BATCH-031");
    expect(reduce(result, { type: "tick" })).toEqual(result);
  });
  it("dialogs and evidence inspection pause playback without changing results", () => {
    const s = reduce(initialState, { type: "play" });
    const before = deriveWorkflowView(s.activeWorkflowId, 4).result;
    for (const dialog of ["sources", "discovery"] as const) {
      const open = reduce(s, { type: "dialog", dialog });
      expect(open.playback).toBe("paused");
      expect(reduce(open, { type: "play" }).playback).toBe("paused");
    }
    const inspected = reduce(s, { type: "select", evidenceId: "TEST-102", findingId: "test-APP-102" });
    expect(inspected).toMatchObject({ playback: "paused", selectedEvidenceId: "TEST-102", activeFindingId: "test-APP-102" });
    expect(deriveWorkflowView(inspected.activeWorkflowId, 4).result).toEqual(before);
    expect(() => reduce(s, { type: "select", evidenceId: "not-a-record" })).toThrow("Unknown evidence");
  });
  it.each(["change-impact", "release-evidence", "data-handoff"] as WorkflowId[])("replaying %s produces identical results", workflowId => {
    let s = reduce(initialState, { type: "switch", workflowId });
    for (let i = 0; i < 4; i++) s = reduce(s, { type: "next" });
    const first = deriveWorkflowView(workflowId, s.stepIndex);
    s = reduce(s, { type: "previous" });
    s = reduce(s, { type: "next" });
    expect(deriveWorkflowView(workflowId, s.stepIndex)).toEqual(first);
  });
});
