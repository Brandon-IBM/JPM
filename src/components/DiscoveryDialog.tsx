import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

export const discoveryPrompts = [
  "Who owns this workflow?",
  "What do current tools already cover?",
  "Where does review still need coordination?",
  "What small test is worth trying?",
];
export function DiscoverySummary() {
  return <div className="discovery-summary">
    <p className="eyebrow">Discussion, not approval</p>
    <h3>Choose a bounded test.</h3>
    <p>Compare with existing tools before choosing a test.</p>
    <ol>{discoveryPrompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
  </div>;
}
export function Dialog({ title, onClose, children, className = "" }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);
  return <dialog ref={ref} className={`dialog ${className}`} aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="dialog-heading"><h2 id="dialog-title">{title}</h2><button autoFocus aria-label="Close dialog" className="icon-button" onClick={onClose}><Icon name="close" size={20} /></button></div>
    <div className="dialog-content">{children}</div>
  </dialog>;
}
export function DiscoveryDialog({ onClose }: { onClose: () => void }) {
  return <Dialog title="Let’s discuss" onClose={onClose} className="discovery-dialog">
    <p className="text-secondary">Compare with existing tools before choosing a test.</p>
    <ol className="discovery-prompts">{discoveryPrompts.map((prompt, i) => <li key={prompt}><span aria-hidden="true">0{i + 1}</span><h3>{prompt}</h3></li>)}</ol>
  </Dialog>;
}
