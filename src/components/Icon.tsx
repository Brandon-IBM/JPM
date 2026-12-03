type Name = "previous" | "next" | "play" | "pause" | "reset" | "arrow" | "document" | "check" | "info" | "close";
export function Icon({ name, size = 16 }: { name: Name; size?: number }) {
  const paths: Record<Name, React.ReactNode> = {
    previous: <path d="m14 5-7 7 7 7" />,
    next: <path d="m9 5 7 7-7 7" />,
    play: <path d="m8 5 11 7-11 7Z" />,
    pause: <><path d="M8 5v14M16 5v14" /></>,
    reset: <><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" /></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    document: <><path d="M14 3H5v18h14V8Zm0 0v5h5M8 12h8M8 16h6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7v1" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
