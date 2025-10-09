type NavItem = { label: string; href: string };

interface HeaderNavigationProps {
  currentPath?: string;
  items?: NavItem[];
  orientation?: "row" | "col";
  className?: string;
  inverted?: boolean;
}

export function HeaderNavigation({
  currentPath = "/",
  orientation = "row",
  className = "",
  inverted = false,
  items = [
    { label: "Sobre nós", href: "/" },
    { label: "Como trabalhamos", href: "/como-trabalhamos" },
    { label: "Planos", href: "/planos" },
    { label: "Clientes", href: "/clientes" },
  ],
}: HeaderNavigationProps) {
  const isRow = orientation === "row";
  const baseColor = inverted ? "text-white/90 hover:text-white" : "text-grey-800 hover:text-secondary";
  const currentColor = inverted ? "aria-[current=page]:text-white" : "aria-[current=page]:text-primary";

  return (
    <nav
      aria-label="Navegação principal"
      className={["", className].join(" ")}
    >
      <ul className={isRow ? "flex items-center gap-4" : "flex flex-col gap-2"}>
        {items.map((item) => {
          const isCurrent = currentPath === item.href;

          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={[
                  "relative inline-flex items-center font-medium cursor-pointer transition",
                  isRow ? "px-3 py-2 text-body1" : "w-full px-3 py-3 text-body1",
                  baseColor,
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg",
                  isRow
                    ? [
                        "after:absolute after:left-2 after:right-2 after:-bottom-[10px]",
                        "after:h-[3px] after:rounded-full after:bg-secondary",
                        "after:opacity-0 hover:after:opacity-40",
                        "aria-[current=page]:after:opacity-100",
                      ].join(" ")
                    : "",
                  !isRow
                    ? [
                        "border border-transparent rounded-xl",
                        "hover:border-primary/40 hover:bg-secondary/5",
                        inverted
                          ? "aria-[current=page]:border-white/40 aria-[current=page]:bg-white/10 aria-[current=page]:text-white"
                          : "aria-[current=page]:border-primary aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary",
                      ].join(" ")
                    : currentColor,
                ].join(" ")}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
