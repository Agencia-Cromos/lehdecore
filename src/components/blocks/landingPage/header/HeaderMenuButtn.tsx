type Props = { onClick: () => void; className?: string; inverted?: boolean };

export function HeaderMenuButton({ onClick, className = "", inverted = false }: Props) {
  return (
    <button
      type="button"
      aria-label="Abrir menu"
      aria-haspopup="dialog"
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center rounded-full p-2",
        inverted
          ? "border border-white/25 hover:bg-white/10"
          : "border border-grey-800/15 hover:bg-grey-800/5",
        "cursor-pointer transition",
        className,
      ].join(" ")}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M4 12h16M4 17h16"
          className={inverted ? "stroke-white" : "stroke-grey-900"}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
