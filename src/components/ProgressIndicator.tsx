import { stages, stageNames } from "../domain/types";

export function ProgressIndicator({ stepIndex }: { stepIndex: number }) {
  return <div className="progress-indicator" aria-label={`Step ${stepIndex + 1} of 7: ${stageNames[stages[stepIndex]]}`}>
    <div className="progress-copy"><span>Step {stepIndex + 1} of 7</span><strong>{stageNames[stages[stepIndex]]}</strong></div>
    <div className="step-track" aria-hidden="true">{stages.map((s, i) => <span key={s} className={i === stepIndex ? "current" : i < stepIndex ? "complete" : ""} />)}</div>
  </div>;
}
