type Props = { inverted?: boolean };

export function HeaderActions({ inverted = false }: Props) {
  return (
    <div className="flex gap-4">
      <button
        className={[
          "px-4 py-2 rounded-full cursor-pointer transform transition duration-200 hover:scale-105",
          inverted
            ? "border border-white text-white hover:bg-white hover:text-primary"
            : "border border-primary text-primary hover:bg-primary hover:text-white",
        ].join(" ")}
      >
        Fale Conosco!!
      </button>
      <button
        className={[
          "px-4 py-2 rounded-full cursor-pointer transform transition duration-200 hover:scale-105",
          inverted ? "bg-white text-primary hover:opacity-90" : "bg-primary text-white hover:opacity-90",
        ].join(" ")}
      >
        Planos
      </button>
    </div>
  );
}
