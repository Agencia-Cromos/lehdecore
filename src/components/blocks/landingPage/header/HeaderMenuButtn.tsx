type Props = { onClick: () => void; className?: string; };

export function HeaderMenuButton({ onClick, className = "" }: Props) {
  return (
    <button
      type="button"
      aria-label="Abrir menu"
      aria-haspopup="dialog"
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center rounded-full p-2",
        "border border-grey-800/15 hover:bg-grey-800/5",
        "cursor-pointer transition",
        className,
      ].join(" ")}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16"
              className="stroke-grey-900" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </button>
  );
}
